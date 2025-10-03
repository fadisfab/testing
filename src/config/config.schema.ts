import * as Joi from "joi";

const configValidationSchema = Joi.object({
  ENV: Joi.required().valid("development", "production", "test"),
  PORT: Joi.number().required(),
  APP_NAME: Joi.string().required(),
  APP_URL: Joi.string().required(),

  DB_DRIVER: Joi.required().valid("mysql", "mariadb"),
  DB_HOST: Joi.required(),
  DB_PORT: Joi.number().required(),
  DB_NAME: Joi.string().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),

  JWT_SECRET_KEY: Joi.string().required(),

  QR_URL: Joi.string().required(),

  GOOGLE_CLIENT_ID: Joi.string().required(),
  GOOGLE_CLIENT_SECRET: Joi.string().required(),
  GOOGLE_CALLBACK_URL: Joi.string().required(),
  GOOGLE_AFTER_CALLBACK_URL: Joi.string().required(),

  PUBLIC_DIRECTORY_HOST: Joi.string().required(),
  CLIP_DIRECTORY: Joi.string().required(),
  THUMBNAIL_DIRECTORY: Joi.string().required(),

  X_UPLOAD_TOKEN_UUID: Joi.string().required()
});

export { configValidationSchema };
