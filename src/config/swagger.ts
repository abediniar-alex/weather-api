import path from "path";
import YAML from "yamljs";
import swaggerUi from "swagger-ui-express";

const swaggerDocument = YAML.load(
    path.join(__dirname, "../../swagger.yaml")
);

export const swaggerSetup = {
    serve: swaggerUi.serve,
    setup: swaggerUi.setup(swaggerDocument),
    document: swaggerDocument
};