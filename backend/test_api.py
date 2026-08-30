import requests

url = "http://127.0.0.1:8000/api/chat"
payload = {
    "mensaje": "Quiero saber qué hace un programador",
    "area": "desarrollo",
    "historial": []
}

try:
    response = requests.post(url, json=payload)
    print("Status Code:", response.status_code)
    print("Response Headers:", response.headers)
    print("Response JSON:")
    import pprint
    pprint.pprint(response.json())
except Exception as e:
    print("Failed to request:", e)
