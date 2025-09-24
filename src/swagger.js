export const openApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "CineFast API",
    version: "1.0.0",
    description: "API REST pour la gestion de films et critiques",
    contact: {
      name: "CineFast Team",
      email: "dev@cinefast.com"
    }
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Serveur de développement"
    }
  ],
  paths: {
    "/health": {
      get: {
        tags: ["System"],
        summary: "Vérification de l'état de l'API",
        responses: {
          200: {
            description: "API opérationnelle",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/films": {
      get: {
        tags: ["Films"],
        summary: "Lister tous les films",
        parameters: [
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 50 },
            description: "Nombre maximum de films à retourner"
          },
          {
            name: "offset",
            in: "query",
            schema: { type: "integer", minimum: 0, default: 0 },
            description: "Nombre de films à ignorer"
          }
        ],
        responses: {
          200: {
            description: "Liste des films récupérée avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Film" }
                    },
                    meta: {
                      type: "object",
                      properties: {
                        total: { type: "integer" },
                        limit: { type: "integer" },
                        offset: { type: "integer" }
                      }
                    }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" }
        }
      },
      post: {
        tags: ["Films"],
        summary: "Créer un nouveau film",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/FilmInput" }
            }
          }
        },
        responses: {
          201: {
            description: "Film créé avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { $ref: "#/components/schemas/Film" },
                    message: { type: "string" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" }
        }
      }
    },
    "/films/{id}": {
      get: {
        tags: ["Films"],
        summary: "Récupérer un film par son ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID du film"
          }
        ],
        responses: {
          200: {
            description: "Film récupéré avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { $ref: "#/components/schemas/Film" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      },
      put: {
        tags: ["Films"],
        summary: "Mettre à jour un film",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID du film"
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/FilmInput" }
            }
          }
        },
        responses: {
          200: {
            description: "Film mis à jour avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { $ref: "#/components/schemas/Film" },
                    message: { type: "string" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      },
      delete: {
        tags: ["Films"],
        summary: "Supprimer un film",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID du film"
          }
        ],
        responses: {
          200: {
            description: "Film supprimé avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/reviews/films/{id}/reviews": {
      get: {
        tags: ["Reviews"],
        summary: "Lister les critiques d'un film",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID du film"
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 50 },
            description: "Nombre maximum de critiques à retourner"
          },
          {
            name: "offset",
            in: "query",
            schema: { type: "integer", minimum: 0, default: 0 },
            description: "Nombre de critiques à ignorer"
          }
        ],
        responses: {
          200: {
            description: "Liste des critiques récupérée avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Review" }
                    },
                    meta: {
                      type: "object",
                      properties: {
                        filmId: { type: "integer" },
                        total: { type: "integer" },
                        limit: { type: "integer" },
                        offset: { type: "integer" }
                      }
                    }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      },
      post: {
        tags: ["Reviews"],
        summary: "Créer une critique pour un film",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID du film"
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ReviewInput" }
            }
          }
        },
        responses: {
          201: {
            description: "Critique créée avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { $ref: "#/components/schemas/Review" },
                    message: { type: "string" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/reviews/{id}": {
      delete: {
        tags: ["Reviews"],
        summary: "Supprimer une critique",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID de la critique"
          }
        ],
        responses: {
          200: {
            description: "Critique supprimée avec succès",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" }
                  }
                }
              }
            }
          },
          400: { $ref: "#/components/responses/BadRequest" },
          404: { $ref: "#/components/responses/NotFound" }
        }
      }
    }
  },
  components: {
    schemas: {
      Film: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "Inception" },
          director: { type: "string", nullable: true, example: "Christopher Nolan" },
          year: { type: "integer", nullable: true, example: 2010 },
          genre: { type: "string", nullable: true, example: "Sci-Fi" }
        },
        required: ["id", "title"]
      },
      FilmInput: {
        type: "object",
        properties: {
          title: { type: "string", example: "Inception" },
          director: { type: "string", nullable: true, example: "Christopher Nolan" },
          year: { type: "integer", nullable: true, minimum: 1800, example: 2010 },
          genre: { type: "string", nullable: true, example: "Sci-Fi" }
        },
        required: ["title"]
      },
      Review: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          film_id: { type: "integer", example: 1 },
          author: { type: "string", nullable: true, example: "John Doe" },
          rating: { type: "integer", minimum: 0, maximum: 5, example: 4 },
          comment: { type: "string", nullable: true, example: "Film excellent !" },
          created_at: { type: "string", format: "date-time", example: "2024-01-15T10:30:00Z" }
        },
        required: ["id", "film_id", "rating"]
      },
      ReviewInput: {
        type: "object",
        properties: {
          author: { type: "string", nullable: true, example: "John Doe" },
          rating: { type: "integer", minimum: 0, maximum: 5, example: 4 },
          comment: { type: "string", nullable: true, example: "Film excellent !" }
        },
        required: ["rating"]
      },
      Error: {
        type: "object",
        properties: {
          error: { type: "string", example: "Message d'erreur" }
        }
      }
    },
    responses: {
      BadRequest: {
        description: "Requête invalide",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" }
          }
        }
      },
      NotFound: {
        description: "Ressource non trouvée",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" }
          }
        }
      },
      InternalServerError: {
        description: "Erreur serveur interne",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" }
          }
        }
      }
    }
  }
};