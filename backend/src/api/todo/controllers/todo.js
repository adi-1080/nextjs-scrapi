"use strict";

const {
  createCoreController,
} = require("@strapi/strapi")
  .factories;

module.exports =
  createCoreController(
    "api::todo.todo",
    ({ strapi }) => ({

      async create(ctx) {

        const user =
          ctx.state.user;

        if (!user) {
          return ctx.unauthorized(
            "You must be logged in"
          );
        }

        ctx.request.body.data.user =
          user.id;

        return await super.create(
          ctx
        );
      },

      async find(ctx) {

        const user =
          ctx.state.user;

        if (!user) {
          return ctx.unauthorized(
            "You must be logged in"
          );
        }

        ctx.query.filters = {
          ...(ctx.query.filters || {}),
          user: {
            id: {
              $eq: user.id,
            },
          },
        };

        return await super.find(
          ctx
        );
      },
    })
  );