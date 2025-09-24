import request from "supertest";

// Mock DB query function before importing app
const mockQuery = jest.fn();

jest.unstable_mockModule("../src/db.js", () => ({
  query: mockQuery,
  pool: {
    query: mockQuery
  }
}));

// Import app after mocking db
const { default: app } = await import("../src/app.js");

describe("Films", () => {
  beforeEach(() => {
    mockQuery.mockReset();
  });

  it("GET /films -> array (may be empty)", async () => {
    // Mock DB response
    mockQuery.mockResolvedValueOnce({
      rows: [
        { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010, genre: "Sci-Fi" },
      ],
    });

    const res = await request(app).get("/films");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body).toHaveProperty('meta');
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].title).toBe("Inception");
    expect(res.body.meta.total).toBe(1);
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it("GET /films -> empty array when no films", async () => {
    mockQuery.mockResolvedValueOnce({
      rows: [],
    });

    const res = await request(app).get("/films");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBe(0);
    expect(res.body.meta.total).toBe(0);
  });

  it("POST /films -> creates a new film", async () => {
    const newFilm = {
      title: "The Matrix",
      director: "The Wachowskis",
      year: 1999,
      genre: "Sci-Fi"
    };

    // Mock DB insert response
    mockQuery.mockResolvedValueOnce({
      rows: [{ id: 2, ...newFilm }],
    });

    const res = await request(app)
      .post("/films")
      .send(newFilm);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('data');
    expect(res.body).toHaveProperty('message');
    expect(res.body.data).toHaveProperty('id');
    expect(res.body.data.title).toBe(newFilm.title);
    expect(res.body.data.director).toBe(newFilm.director);
    expect(res.body.data.year).toBe(newFilm.year);
    expect(res.body.data.genre).toBe(newFilm.genre);
    expect(res.body.message).toBe("Film créé avec succès");
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });
});
