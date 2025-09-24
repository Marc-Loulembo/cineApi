import { query } from "../db.js";
import { getFilmById } from "./filmsServices.js";

// Liste les critiques d'un film
export async function listReviewsByFilmId(filmId, { limit = 50, offset = 0 } = {}) {
  if (!filmId || isNaN(parseInt(filmId))) {
    throw { status: 400, message: "ID de film invalide" };
  }
  await getFilmById(filmId);

  const text = `
    SELECT id, film_id, author, rating, comment, created_at 
    FROM reviews 
    WHERE film_id = $1 
    ORDER BY created_at DESC 
    LIMIT $2 OFFSET $3
  `;
  const result = await query(text, [filmId, limit, offset]);
  return result.rows;
}

// Crée une critique pour un film
export async function createReview(filmId, { author, rating, comment }) {
  if (!filmId || isNaN(parseInt(filmId))) {
    throw { status: 400, message: "ID de film invalide" };
  }
  await getFilmById(filmId);

  if (rating === undefined || rating === null || isNaN(parseInt(rating))) {
    throw { status: 400, message: "La note est obligatoire" };
  }
  const ratingNum = parseInt(rating);
  if (ratingNum < 0 || ratingNum > 5) {
    throw { status: 400, message: "La note doit être entre 0 et 5" };
  }
  if (author && author.trim().length === 0) {
    throw { status: 400, message: "Le nom de l'auteur ne peut pas être vide" };
  }

  const text = `
    INSERT INTO reviews (film_id, author, rating, comment) 
    VALUES ($1, $2, $3, $4) 
    RETURNING id, film_id, author, rating, comment, created_at
  `;
  const values = [
    parseInt(filmId),
    author?.trim() || null,
    ratingNum,
    comment?.trim() || null
  ];

  const result = await query(text, values);
  return result.rows[0];
}

// Supprime une critique
export async function deleteReview(id) {
  if (!id || isNaN(parseInt(id))) {
    throw { status: 400, message: "ID de critique invalide" };
  }

  const checkText = "SELECT id FROM reviews WHERE id = $1";
  const checkResult = await query(checkText, [id]);
  if (checkResult.rows.length === 0) {
    throw { status: 404, message: "Critique non trouvée" };
  }

  const text = "DELETE FROM reviews WHERE id = $1";
  await query(text, [id]);
  return { message: "Critique supprimée avec succès" };
}
