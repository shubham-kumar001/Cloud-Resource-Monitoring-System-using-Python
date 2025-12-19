from flask import Flask, render_template, jsonify
import psutil
import platform
import socket

app = Flask(__name__)

def get_system_metrics():
    return {
        "cpu": psutil.cpu_percent(interval=1),
        "ram": psutil.virtual_memory().percent,
        "disk": psutil.disk_usage('/').percent,
        "hostname": socket.gethostname(),
        "os": platform.system() + " " + platform.release(),
        "processor": platform.processor()
    }

@app.route("/")
def dashboard():
    return render_template("index.html")

@app.route("/api/metrics")
def metrics():
    return jsonify(get_system_metrics())

if __name__ == "__main__":
    app.run(debug=True)
