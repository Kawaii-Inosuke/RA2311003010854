import requests
from datetime import datetime
import os

API_URL = "http://20.207.122.201/evaluation-service/notifications"
TOKEN = os.getenv("NOTIFICATION_TOKEN", "")

def fetch_notifications():
    try:
        headers = {}
        if TOKEN: headers["Authorization"] = f"Bearer {TOKEN}"
        response = requests.get(API_URL, headers=headers, timeout=5)
        if response.status_code == 200:
            return response.json().get("notifications", [])
        else:
            print(f"API Error: {response.status_code}")
    except:
        print("Connection failed.")
    
    print("Using mock data for demonstration...")
    return [
        {"ID": "1", "Type": "Placement", "Message": "Google - Selected", "Timestamp": "2026-05-02 10:00:00"},
        {"ID": "2", "Type": "Result", "Message": "Data Structures - Pass", "Timestamp": "2026-05-02 09:30:00"},
        {"ID": "3", "Type": "Event", "Message": "Tech Fest 2026", "Timestamp": "2026-05-02 08:00:00"},
        {"ID": "4", "Type": "Placement", "Message": "Microsoft - Round 2", "Timestamp": "2026-05-01 12:00:00"},
        {"ID": "5", "Type": "Result", "Message": "Operating Systems - Grades", "Timestamp": "2026-05-01 11:00:00"},
        {"ID": "6", "Type": "Event", "Message": "Hackathon Registration", "Timestamp": "2026-05-01 10:00:00"},
        {"ID": "7", "Type": "Placement", "Message": "Amazon - Shortlisted", "Timestamp": "2026-04-30 14:00:00"},
        {"ID": "8", "Type": "Result", "Message": "Database Management - A+", "Timestamp": "2026-04-30 13:00:00"},
        {"ID": "9", "Type": "Event", "Message": "Sports Meet Invitation", "Timestamp": "2026-04-30 12:00:00"},
        {"ID": "10", "Type": "Placement", "Message": "Apple - Internship Offer", "Timestamp": "2026-04-29 16:00:00"}
    ]

def get_priority():
    data = fetch_notifications()
    weights = {"Placement": 3, "Result": 2, "Event": 1}
    # Sort: Weight Desc, then Time Desc
    sorted_data = sorted(data, key=lambda x: (weights.get(x["Type"], 0), x["Timestamp"]), reverse=True)
    
    print("\n--- Priority Inbox (Top 10) ---")
    for n in sorted_data[:10]:
        print(f"[{n['Type']}] {n['Message']} ({n['Timestamp']})")

if __name__ == "__main__":
    get_priority()
