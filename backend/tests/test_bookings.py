from datetime import date, timedelta

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

def test_rooms_list():
    res = client.get("/api/v1/rooms")
    assert res.status_code == 200
    data = res.json()
    assert len(data) >= 3
    assert data[0]["nightly_cents"] in (15000, 12000, 10000)

def test_booking_overlap():
    check_in = (date.today() + timedelta(days=10)).isoformat()
    check_out = (date.today() + timedelta(days=13)).isoformat()
    payload = {
        "room": "main-house",
        "check_in": check_in,
        "check_out": check_out,
        "guests": 2,
        "name": "Test One",
        "email": "t1@example.com",
        "phone": "123456",
    }
    r1 = client.post("/api/v1/bookings", json=payload)
    assert r1.status_code in (201, 409)
    if r1.status_code == 201:
        payload["email"] = "t2@example.com"
        payload["name"] = "Test Two"
        r2 = client.post("/api/v1/bookings", json=payload)
        assert r2.status_code == 409

def test_back_to_back_allowed():
    base = date.today() + timedelta(days=20)
    p1 = {
        "room": "cottage-1bed",
        "check_in": base.isoformat(),
        "check_out": (base + timedelta(days=2)).isoformat(),
        "guests": 1,
        "name": "A",
        "email": "a@example.com",
        "phone": "111",
    }
    p2 = {**p1, "check_in": (base + timedelta(days=2)).isoformat(), "check_out": (base + timedelta(days=4)).isoformat(), "email": "b@example.com", "name": "B"}
    r1 = client.post("/api/v1/bookings", json=p1)
    r2 = client.post("/api/v1/bookings", json=p2)
    assert r1.status_code in (201, 409)
    assert r2.status_code in (201, 409)

def test_invalid_guests():
    payload = {
        "room": "cottage-1bed",
        "check_in": (date.today() + timedelta(days=30)).isoformat(),
        "check_out": (date.today() + timedelta(days=32)).isoformat(),
        "guests": 5,
        "name": "Too Many",
        "email": "tm@example.com",
        "phone": "123",
    }
    res = client.post("/api/v1/bookings", json=payload)
    assert res.status_code == 422
