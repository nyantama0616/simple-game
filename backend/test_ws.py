import asyncio
import websockets
import json

async def test_websocket():
    uri = "ws://localhost:8765"
    try:
        async with websockets.connect(uri) as websocket:
            message = {"content": "Hello WebSocket!", "sender": "test"}
            await websocket.send(json.dumps(message))
            response = await websocket.recv()
            print(f"Sent: {message}")
            print(f"Received: {response}")
    except Exception as e:
        print(f"Error: {e}")

asyncio.run(test_websocket())