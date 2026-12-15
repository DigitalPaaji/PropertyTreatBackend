
import Service from "../models/Service.js";
import { createAdminResourceController } from "./adminResourceController.js";

const serviceController = createAdminResourceController(Service, {
  populate: true,
});

export const getAdminServices = serviceController.getAll;
export const createAdminService = serviceController.create;
export const updateAdminService = serviceController.update;
export const deleteAdminService = serviceController.remove;
