
import Pillar from "../models/Pillar.js";
import { createAdminResourceController } from "./adminResourceController.js";

const pillarController = createAdminResourceController(Pillar, {
  populate: true,
});

export const getAdminPillars = pillarController.getAll;
export const createAdminPillar = pillarController.create;
export const updateAdminPillar = pillarController.update;
export const deleteAdminPillar = pillarController.remove;
