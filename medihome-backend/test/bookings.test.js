const request = require("supertest");
const app = require("../app");

describe("Booking Routes", () => {
  let token;

  beforeAll(async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "test@mail.com",
      password: "test123"
    });
    token = res.body.token;
  });

  it("POST /api/bookings - create new booking", async () => {
    const res = await request(app)
      .post("/api/bookings")
      .set("Authorization", `Bearer ${token}`)
      .send({
        serviceId: 1,
        date: "2025-08-10",
        time: "10:00"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  it("GET /api/bookings - list bookings", async () => {
    const res = await request(app)
      .get("/api/bookings")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
