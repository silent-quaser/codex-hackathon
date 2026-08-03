from app.main import app


def test_health() -> None:
    from fastapi.testclient import TestClient

    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}


def test_dashboard_contract() -> None:
    from fastapi.testclient import TestClient

    with TestClient(app) as client:
        response = client.get("/api/dashboard")
        assert response.status_code == 200
        payload = response.json()
        assert payload["repositories"]
        assert payload["metrics"]["health"] > 0


def test_chat_fallback() -> None:
    from fastapi.testclient import TestClient

    with TestClient(app) as client:
        response = client.post("/api/chat", json={"message": "Explain authentication"})
        assert response.status_code == 200
        assert "answer" in response.json()
