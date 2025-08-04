const request = require("supertest");
const app = require("../app");

describe("User Routes", () => {
  let token;

  beforeAll(async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "test@mail.com", // use a valid seeded/test user
      password: "test123"
    });
    token = res.body.token;
  });

  it("GET /api/users - should return all users", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
