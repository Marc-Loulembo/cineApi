import {
  listFilms as listFilmsService,
  getFilmById as getFilmByIdService,
  createFilm as createFilmService,
  updateFilm as updateFilmService,
  deleteFilm as deleteFilmService
} from "../services/filmsServices.js";

export async function listFilms(req, res, next) {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    // Validation des paramètres
    if (limit < 1 || limit > 100) {
      return res.status(400).json({ error: "Limit doit être entre 1 et 100" });
    }
    if (offset < 0) {
      return res.status(400).json({ error: "Offset doit être positif ou nul" });
    }

    const films = await listFilmsService({ limit, offset });
    res.status(200).json({
      data: films,
      meta: {
        total: films.length,
        limit,
        offset
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getFilm(req, res, next) {
  try {
    const { id } = req.params;
    const film = await getFilmByIdService(id);
    res.status(200).json({ data: film });
  } catch (error) {
    next(error);
  }
}

export async function createFilm(req, res, next) {
  try {
    const { title, director, year, genre } = req.body;
    
    const film = await createFilmService({
      title,
      director,
      year,
      genre
    });
    

    res.status(201).json({
      data: film,
      message: "Film créé avec succès"
    });
  } catch (error) {
    next(error);
  }
}

export async function updateFilm(req, res, next) {
  try {
    const { id } = req.params;
    const { title, director, year, genre } = req.body;
    
    const film = await updateFilmService(id, {
      title,
      director,
      year,
      genre
    });

    res.status(200).json({
      data: film,
      message: "Film mis à jour avec succès"
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteFilm(req, res, next) {
  try {
    const { id } = req.params;
    const result = await deleteFilmService(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}