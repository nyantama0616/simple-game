import asyncio
import websockets
import json
from datetime import datetime

connected_clients = set()

async def handle_client(websocket, path):
    global connected_clients
    connected_clients.add(websocket)
    try:
        async for message in websocket:
            try:
                data = json.loads(message)
                
                response = {
                    "type": "message",
                    "content": data.get("content", ""),
                    "timestamp": datetime.now().isoformat(),
                    "sender": data.get("sender", "Anonymous")
                }
                
                message_json = json.dumps(response)
                
                disconnected = set()
                for client in connected_clients:
                    try:
                        await client.send(message_json)
                    except websockets.exceptions.ConnectionClosed:
                        disconnected.add(client)
                
                connected_clients -= disconnected
                
            except json.JSONDecodeError:
                await websocket.send(json.dumps({"error": "Invalid JSON"}))
                
    except websockets.exceptions.ConnectionClosed:
        pass
    finally:
        connected_clients.discard(websocket)

async def main():
    print("Starting WebSocket server on 0.0.0.0:8765...")
    server = await websockets.serve(handle_client, "0.0.0.0", 8765)
    await server.wait_closed()

if __name__ == "__main__":
    asyncio.run(main())