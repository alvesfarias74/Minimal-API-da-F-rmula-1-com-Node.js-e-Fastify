import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*"
});

const teams = [
  { id: 1, name: "McLaren", base: "Woking", country: "United Kingdom" },
  { id: 2, name: "Ferrari", base: "Maranello", country: "Italy" },
  { id: 3, name: "Mercedes", base: "Brackley", country: "United Kingdom" },
  { id: 4, name: "Red Bull Racing", base: "Milton Keynes", country: "United Kingdom" },
  { id: 5, name: "Aston Martin", base: "Silverstone", country: "United Kingdom" },
  { id: 6, name: "Alpine", base: "Enstone", country: "United Kingdom" },
  { id: 7, name: "Haas", base: "Kannapolis", country: "United States" },
  { id: 8, name: "Racing Bulls", base: "Faenza", country: "Italy" },
  { id: 9, name: "Williams", base: "Grove", country: "United Kingdom" },
  { id: 10, name: "Sauber", base: "Hinwil", country: "Switzerland" }
];

const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Yuki Tsunoda", team: "Red Bull Racing" },

  { id: 3, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },

  { id: 5, name: "Lando Norris", team: "McLaren" },
  { id: 6, name: "Oscar Piastri", team: "McLaren" },

  { id: 7, name: "George Russell", team: "Mercedes" },
  { id: 8, name: "Andrea Kimi Antonelli", team: "Mercedes" },

  { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 10, name: "Lance Stroll", team: "Aston Martin" },

  { id: 11, name: "Pierre Gasly", team: "Alpine" },
  { id: 12, name: "Franco Colapinto", team: "Alpine" },

  { id: 13, name: "Esteban Ocon", team: "Haas" },
  { id: 14, name: "Oliver Bearman", team: "Haas" },

  { id: 15, name: "Liam Lawson", team: "Racing Bulls" },
  { id: 16, name: "Isack Hadjar", team: "Racing Bulls" },

  { id: 17, name: "Alexander Albon", team: "Williams" },
  { id: 18, name: "Carlos Sainz", team: "Williams" },

  { id: 19, name: "Nico Hülkenberg", team: "Sauber" },
  { id: 20, name: "Gabriel Bortoleto", team: "Sauber" }
];

server.get("/teams", async(request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async(request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface TeamsParams {
  id: string;
}

interface DriversParams {
  id: string;
}

server.get<{ Params: TeamsParams }>(
  "/teams/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const team = teams.find((t) => t.id === id);

    if (!team) {
      response.type("application/json").code(404);
      return { message: "Team not found" };
    } else {
      response.type("application/json").code(200);
      return { team };
    }
  }
);


server.get<{Params: DriversParams}>(
  "/drivers/:id", 
  async(request, response) => {
    const id = parseInt (request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if(!driver) {
      response.type("application/json").code(404);
    return {message: "Driver not found"};
    } else {
      response.type("application/json").code(200);
    return { driver };
    }
});

server.listen({ port: 3333}, () => {
  console.log("Server is running on port 3333");
});