import { npcController } from "./NPC.controller";
import { MainDataSource } from "../data-source";

jest.mock("../data-source", () => ({
  MainDataSource: {
    getRepository: jest.fn(),
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("npcController.create", () => {
  it("setzt public-Default und createdByUserId und gibt 201 zurück", async () => {
    const saveMock = jest.fn().mockResolvedValue({
      id: "42",
      name: "Goblin",
      public: true,
      createdByUserId: "user-1",
    });

    (MainDataSource.getRepository as jest.Mock).mockReturnValue({ save: saveMock });

    const req: any = {
      body: { name: "Goblin" }, // public nicht gesetzt -> Default greift
      user: { id: "user-1", username: "Tester" },
    };

    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const res: any = { status };

    await npcController.create(req, res);

    expect(saveMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Goblin",
        public: true,
        createdByUserId: "user-1",
      }),
    );
    expect(status).toHaveBeenCalledWith(201);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "42",
        name: "Goblin",
      }),
    );
  });
});

describe("npcController.getById", () => {
  it("gibt öffentlichen NPC zurück (kein User nötig)", async () => {
    const findOneMock = jest.fn().mockResolvedValue({
      id: "1",
      name: "Ork",
      public: true,
      createdByUserId: "owner-1",
    });

    (MainDataSource.getRepository as jest.Mock).mockReturnValue({ findOne: findOneMock });

    const req: any = {
      params: { id: "1" },
      user: undefined,
    };

    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const res: any = { status, json };

    await npcController.getById(req, res);

    expect(findOneMock).toHaveBeenCalled();
    // bei Erfolg normalerweise Status 200 -> status nicht (oder mit 200) aufgerufen
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "1",
        name: "Ork",
      }),
    );
  });

  it("liefert 404, wenn NPC nicht gefunden wird", async () => {
    const findOneMock = jest.fn().mockResolvedValue(undefined);

    (MainDataSource.getRepository as jest.Mock).mockReturnValue({ findOne: findOneMock });

    const req: any = {
      params: { id: "999" },
      user: { id: "user-1", role: "user" },
    };

    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const res: any = { status, json };

    await npcController.getById(req, res);

    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith(expect.any(Object)); // z.B. { error: 'NPC not found' }
  });

  it("verweigert Zugriff (403) auf privaten NPC für fremden User", async () => {
    const findOneMock = jest.fn().mockResolvedValue({
      id: "2",
      name: "Geheimer Drache",
      public: false,
      createdByUserId: "owner-1",
    });

    (MainDataSource.getRepository as jest.Mock).mockReturnValue({ findOne: findOneMock });

    const req: any = {
      params: { id: "2" },
      user: { id: "other-user", role: "user" },
    };

    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const res: any = { status, json };

    await npcController.getById(req, res);

    expect(status).toHaveBeenCalledWith(403);
    expect(json).toHaveBeenCalledWith(expect.any(Object)); // z.B. { error: 'Not authorized' }
  });

  it("erlaubt Besitzer Zugriff auf privaten NPC", async () => {
    const findOneMock = jest.fn().mockResolvedValue({
      id: "3",
      name: "Privater Golem",
      public: false,
      createdByUserId: "owner-1",
    });

    (MainDataSource.getRepository as jest.Mock).mockReturnValue({ findOne: findOneMock });

    const req: any = {
      params: { id: "3" },
      user: { id: "owner-1", role: "user" },
    };

    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const res: any = { status, json };

    await npcController.getById(req, res);

    expect(status).not.toHaveBeenCalledWith(403);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "3",
        name: "Privater Golem",
      }),
    );
  });
});

test("hello world", () => {
  expect(true).toBe(true);
});