"""Energy Studio plant storage. No equipment control."""
from __future__ import annotations

import asyncio
import json
import re
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

DOMAIN = "energy_studio"
DATA_KEY = "energy_studio_store"
STORAGE_VERSION = 1
STORAGE_KEY = "energy_studio.plants"
PROJECT_RE = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
MAX_BYTES = 2_000_000


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Load storage once and register WebSocket commands."""
    store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
    loaded = await store.async_load()
    plants = loaded if isinstance(loaded, dict) else {}
    hass.data[DATA_KEY] = {"store": store, "plants": plants, "lock": asyncio.Lock()}
    websocket_api.async_register_command(hass, ws_get_plant)
    websocket_api.async_register_command(hass, ws_save_plant)
    return True


@websocket_api.websocket_command(
    {vol.Required("type"): "energy_studio/get_plant",
     vol.Required("project_id"): str}
)
@websocket_api.async_response
async def ws_get_plant(hass: HomeAssistant, connection: websocket_api.ActiveConnection,
                       msg: dict[str, Any]) -> None:
    """Read one plant, including its revision."""
    key = msg["project_id"]
    if not PROJECT_RE.fullmatch(key):
        connection.send_error(msg["id"], "invalid_project", "Ungültige Projekt-ID")
        return
    value = hass.data[DATA_KEY]["plants"].get(key)
    connection.send_result(msg["id"], value or {"revision": 0, "plant": None})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "energy_studio/save_plant",
     vol.Required("project_id"): str,
     vol.Required("plant"): dict,
     vol.Required("revision"): vol.All(vol.Coerce(int), vol.Range(min=0))}
)
@websocket_api.async_response
async def ws_save_plant(hass: HomeAssistant, connection: websocket_api.ActiveConnection,
                        msg: dict[str, Any]) -> None:
    """Save a validated JSON plant; reject stale writes."""
    key, plant = msg["project_id"], msg["plant"]
    if not PROJECT_RE.fullmatch(key):
        connection.send_error(msg["id"], "invalid_project", "Ungültige Projekt-ID")
        return
    try:
        size = len(json.dumps(plant, ensure_ascii=False))
    except (TypeError, ValueError):
        connection.send_error(msg["id"], "invalid_plant", "Ungültiges JSON")
        return
    if size > MAX_BYTES or plant.get("schema") != 2 or not isinstance(plant.get("devices"), list) or not isinstance(plant.get("lines"), list):
        connection.send_error(msg["id"], "invalid_plant", "Ungültige Anlage oder Datenmenge")
        return
    if len(plant["devices"]) > 400 or len(plant["lines"]) > 1200:
        connection.send_error(msg["id"], "invalid_plant", "Zu viele Komponenten")
        return
    data = hass.data[DATA_KEY]
    async with data["lock"]:
        old = data["plants"].get(key)
        revision = old.get("revision", 0) if isinstance(old, dict) else 0
        if msg["revision"] != revision:
            connection.send_error(msg["id"], "conflict", "Die Anlage wurde auf einem anderen Gerät verändert. Neu laden und Änderungen vergleichen.")
            return
        next_revision = revision + 1
        data["plants"][key] = {"revision": next_revision, "plant": plant}
        await data["store"].async_save(data["plants"])
    connection.send_result(msg["id"], {"revision": next_revision})
