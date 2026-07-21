import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_register_user():
    response = client.post("/api/auth/register", json={
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpassword123"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["user"]["username"] == "testuser"


def test_login_user():
    # First register
    client.post("/api/auth/register", json={
        "username": "logintest",
        "email": "login@example.com",
        "password": "testpassword123"
    })
    # Then login
    response = client.post("/api/auth/login", json={
        "email": "login@example.com",
        "password": "testpassword123"
    })
    assert response.status_code == 200
    assert "access_token" in response.json()


def test_get_me():
    # Register first
    reg_response = client.post("/api/auth/register", json={
        "username": "metest",
        "email": "me@example.com",
        "password": "testpassword123"
    })
    token = reg_response.json()["access_token"]

    # Get me
    response = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert response.json()["username"] == "metest"
