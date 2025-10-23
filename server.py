import http.server
import socketserver
import json
import os

PORT = 8080 # Changed port to 8080
DATA_FILE = "counter_data.json"

def load_unique_ips():
    """Loads the list of unique IPs from the data file."""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            try:
                data = json.load(f)
                return data.get("ips", [])
            except (json.JSONDecodeError, KeyError):
                return []
    return []

def save_unique_ips(ips):
    """Saves the list of unique IPs to the data file."""
    with open(DATA_FILE, 'w') as f:
        json.dump({"ips": ips}, f, indent=4)

class MyRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/count':
            unique_ips = load_unique_ips()
            client_ip = self.client_address[0]
            
            if client_ip not in unique_ips:
                unique_ips.append(client_ip)
                save_unique_ips(unique_ips)
            
            total_unique_visitors = len(unique_ips)
            
            self.send_response(200)
            self.send_header("Content-type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"count": total_unique_visitors}).encode('utf-8'))
        else:
            return super().do_GET()

# --- Main execution block ---
if __name__ == "__main__":
    if not os.path.exists(DATA_FILE):
        save_unique_ips([])
    
    initial_ips = load_unique_ips()
    print(f"Initial total unique visitors loaded: {len(initial_ips)}")
    
    with socketserver.ThreadingTCPServer(("", PORT), MyRequestHandler) as httpd:
        print(f"Serving at port {PORT}")
        httpd.serve_forever()
