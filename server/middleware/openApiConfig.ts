import path from "path";
import fs from "fs";
import yaml from "yaml";
import swaggerUi from "swagger-ui-express";
import { middleware } from "express-openapi-validator";
import { Express } from "express";

/**
 * A function that sets up the swagger configuration so that the openapi validation 
 * can be applied to any app that is passed into it.
 * @param app - Express application
 * @param baseDir - The base directory to parse the openapi.yaml from
 * @returns The openAPI path
 */
export const setupSwagger = (app: Express, baseDir: string) => {
    const openApiPath = path.join(baseDir, 'openapi.yaml');
    const openApiDocument = yaml.parse(fs.readFileSync(openApiPath, 'utf8'));

    // Define the swagger options
    const swaggerOptions = {
        customSiteTitle: "Ski Tour API Documentation",
        customCss: '.swagger-ui .topbar { display: none } .swagger-ui .info { margin: 20px 0 } .swagger-ui .scheme-container { display: none }',
        swaggerOptions: {
            displayRequestDuration: true,
            docExpansion: 'none',
            showCommonExtensions: true
        }
    };

    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument, swaggerOptions));

    // The middelware function to validate the request and response against the specification
    app.use(
        middleware({
            apiSpec: openApiPath,
            validateRequests: true,
            validateResponses: true
        })
    );

    return openApiPath;
};