# Technische thuisopdracht: taakoverzicht

Bouw een kleine maar volledige 3-tier webapplicatie met FastAPI als backend en React als frontend. Het doel is om te beoordelen hoe je omgaat met een onbekend framework of ecosysteem — niet om een productierijp systeem op te leveren.

**Stack:** Python / FastAPI · React · SQLAlchemy
**Tijdsinvestering:** 4–6 uur

## Context

Bouw een minimale takenlijst-applicatie. Geen authenticatie, geen rollen. Leg de nadruk op een heldere structuur en werkende code, niet op volledigheid.

## Architectuur

| Tier | Details |
|------|---------|
| Frontend | React SPA (Vite of CRA). Communiceert via `fetch` of `axios`. Geen styling-framework vereist. |
| API | Python 3.10+ met FastAPI. RESTful routes en Pydantic-modellen voor validatie. |
| Database | SQLAlchemy als ORM verplicht. De keuze van de onderliggende database (SQLite, PostgreSQL, MySQL) is vrij. |

## Vereisten

- **Taken weergeven** — `GET /tasks` geeft alle taken terug; React toont ze in een lijst.
- **Taak aanmaken** — formulier met titel (+ optionele omschrijving) dat POST-t naar `/tasks`.
- **Taak afronden** — schakel gedaan/niet-gedaan via `PATCH /tasks/{id}`; UI weerspiegelt dit direct.
- **Taak verwijderen** — `DELETE /tasks/{id}` met een knop in de UI.
- **Pydantic-validatie** — titel mag niet leeg zijn; geef 422 terug bij ongeldige invoer.
- **SQLAlchemy-model** — definieer een `Task`-model met declaratieve base; gebruik geen ruwe SQL-queries.
- **README** — instructies om beide services lokaal op te starten (maximaal twee commando's).

## Oplevering

- GitHub-repo (of zip) met `/backend`- en `/frontend`-mappen.
- `README.md` met installatie- en opstartinstructies.
- `requirements.txt` of `pyproject.toml` voor de backend.
- Korte toelichting over gemaakte keuzes en wat je anders zou doen met meer tijd.

---
*Streef naar 4–6 uur. Als de tijd krap wordt, schrap dan styling. Een schone, minimale implementatie is beter dan een ambitieuze die half af is.*