import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import {
  SQLiteConnection,
  CapacitorSQLite,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { Publicacion } from '../Interface/Publicacion';

@Injectable({
  providedIn: 'root',
})
export class PublicacionesService {
  sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  db!: SQLiteDBConnection;

  // Evita reiniciar el plugin mas de una vez
  private inicialized = false;
  private initPromise: Promise<void> | null = null;

  plataforma: string = '';
  webInicializado = false;

  DB_NAME: string = 'publicaciones';
  DB_ENCRIPTADA: boolean = false;
  DB_MODE: string = 'no-encryption';
  DB_VERSION: number = 1;
  DB_READ_ONLY: boolean = false;
  TABLE_NAME = 'publicaciones';
  COL_TITULO: string = 'titulo';
  COL_DESCRIPCION: string = 'descripcion';
  COL_FOTO: string = 'foto';
  COL_CREATEDDATE: string = 'createdDate';
  DB_SQL_TABLAS: string = `
    CREATE TABLE IF NOT EXISTS ${this.DB_NAME}(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ${this.COL_TITULO} TEXT NOT NULL,
      ${this.COL_DESCRIPCION} TEXT NOT NULL,
      ${this.COL_FOTO} TEXT NOT NULL,
      ${this.COL_CREATEDDATE} DEFAULT CURRENT_TIMESTAMP
    )
  `;

  constructor() {}

  // En web, el custom element <jeep-sqlite> debe existir en el DOM
  // antes de poder inicializar el almacenamiento web de SQLite.
  private async _iniciarPluginWeb(): Promise<void> {
    await customElements.whenDefined('jeep-sqlite');
    const jeepSqliteEl = document.querySelector('jeep-sqlite');
    if (jeepSqliteEl != null) {
      await this.sqlite.initWebStore();
    }
  }

  async iniciarPlugin(): Promise<void> {
    if (this.inicialized) return;

    if (!this.initPromise) {
      this.initPromise = this._inicializar();
    }

    return this.initPromise;
  }

  private async _inicializar(): Promise<void> {
    this.plataforma = Capacitor.getPlatform();
    if (this.plataforma == 'web') {
      await this._iniciarPluginWeb();
    }
    await this.abrirConexion();
    await this.db.execute(this.DB_SQL_TABLAS);
    this.inicialized = true;
  }

  async abrirConexion() {
    const res = await this.sqlite.checkConnectionsConsistency();
    const isConn = (
      await this.sqlite.isConnection(this.DB_NAME, this.DB_READ_ONLY)
    ).result;
    if (res.result && isConn) {
      this.db = await this.sqlite.retrieveConnection(
        this.DB_NAME,
        this.DB_READ_ONLY,
      );
    } else {
      this.db = await this.sqlite.createConnection(
        this.DB_NAME,
        this.DB_ENCRIPTADA,
        this.DB_MODE,
        this.DB_VERSION,
        this.DB_READ_ONLY,
      );
    }
    await this.db.open();
  }

  async getPublicaciones(): Promise<Publicacion[]> {
    await this.iniciarPlugin();
    const sql = `SELECT * FROM ${this.TABLE_NAME}`;
    try {
      const resultado = await this.db.query(sql);
      return resultado?.values ?? [];
    } catch (error) {
      throw error;
    }
  }

  async addPublicacion(p: Publicacion) {
    await this.iniciarPlugin();

    // Dejar que sql genere la fecha de creaacion
    const sql = `INSERT INTO ${this.TABLE_NAME} (${this.COL_TITULO}, ${this.COL_DESCRIPCION},${this.COL_FOTO}) VALUES(?,?,?)`;
    try {
      await this.db.run(sql, [p.titulo, p.descripcion, p.foto]);
      if (Capacitor.getPlatform() === 'web') {
        await this.sqlite.saveToStore(this.TABLE_NAME);
      }
    } catch (error) {
      throw error;
    }
  }

  async deletePublicacion(id: number) {
    await this.iniciarPlugin();

    const sql = `DELETE FROM ${this.TABLE_NAME} WHERE ID = ?`;
    try {
      await this.db.run(sql, [id]);
      if (Capacitor.getPlatform() === 'web') {
        await this.sqlite.saveToStore(this.TABLE_NAME);
      }
    } catch (error) {
      throw error;
    }
  }
}
