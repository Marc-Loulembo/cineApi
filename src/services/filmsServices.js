import { query } from "../db.js";

// Liste les films avec pagination
export async function listFilms({ limit = 50, offset = 0 } = {}) {
  const text = `
    SELECT id, title, director, year, genre 
    FROM films 
    ORDER BY year DESC, title ASC 
    LIMIT $1 OFFSET $2
  `;
  const result = await query(text, [limit, offset]);
  return result.rows;
}

// Récupère un film par son id
export async function getFilmById(id) {
  if (!id || isNaN(parseInt(id))) {
    throw { status: 400, message: "ID de film invalide" };
  }

  const text = "SELECT id, title, director, year, genre FROM films WHERE id = $1";
  const result = await query(text, [id]);
  
  if (result.rows.length === 0) {
    throw { status: 404, message: "Film non trouvé" };
  }
  
  return result.rows[0];
}

// Crée un nouveau film
export async function createFilm({ title, director, year, genre }) {
  if (!title || title.trim().length === 0) {
    throw { status: 400, message: "Le titre est obligatoire" };
  }

  if (year && (isNaN(parseInt(year)) || year < 1800 || year > new Date().getFullYear() + 5)) {
    throw { status: 400, message: "Année invalide" };
  }

  const text = `
    INSERT INTO films (title, director, year, genre) 
    VALUES ($1, $2, $3, $4) 
    RETURNING id, title, director, year, genre
  `;
  const values = [
    title.trim(),
    director?.trim() || null,
    year ? parseInt(year) : null,
    genre?.trim() || null
  ];
  
  const result = await query(text, values);
  return result.rows[0];
}

// Met à jour un film
export async function updateFilm(id, patch) {
  if (!id || isNaN(parseInt(id))) {
    throw { status: 400, message: "ID de film invalide" };
  }

  await getFilmById(id);

  const updates = [];
  const values = [];
  let paramCount = 1;

  if (patch.title !== undefined) {
    if (!patch.title || patch.title.trim().length === 0) {
      throw { status: 400, message: "Le titre ne peut pas être vide" };
    }
    updates.push(`title = $${paramCount++}`);
    values.push(patch.title.trim());
  }

  if (patch.director !== undefined) {
    updates.push(`director = $${paramCount++}`);
    values.push(patch.director?.trim() || null);
  }

  if (patch.year !== undefined) {
    if (patch.year && (isNaN(parseInt(patch.year)) || patch.year < 1800 || patch.year > new Date().getFullYear() + 5)) {
      throw { status: 400, message: "Année invalide" };
    }
    updates.push(`year = $${paramCount++}`);
    values.push(patch.year ? parseInt(patch.year) : null);
  }

  if (patch.genre !== undefined) {
    updates.push(`genre = $${paramCount++}`);
    values.push(patch.genre?.trim() || null);
  }

  if (updates.length === 0) {
    throw { status: 400, message: "Aucune donnée à mettre à jour" };
  }

  const text = `
    UPDATE films 
    SET ${updates.join(', ')} 
    WHERE id = $${paramCount} 
    RETURNING id, title, director, year, genre
  `;
  values.push(id);

  const result = await query(text, values);
  return result.rows[0];
}

// Supprime un film
export async function deleteFilm(id) {
  if (!id || isNaN(parseInt(id))) {
    throw { status: 400, message: "ID de film invalide" };
  }

  await getFilmById(id);

  const text = "DELETE FROM films WHERE id = $1";
  await query(text, [id]);
  
  return { message: "Film supprimé avec succès" };
}