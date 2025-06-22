import type { DictApiResponseCase, VocabDataType } from "./data_types";

export class IndexedDBManager<T> {
  private dbName: string;
  private version: number;
  private storeName: string;
  private db: IDBDatabase | null = null;

  constructor(dbName: string, storeName: string, version: number = 3) {
    this.dbName = dbName;
    this.storeName = storeName;
    this.version = version;
  }

  /** <-- OPEN DATABASE --> */
  async open(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(request.result);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // When object doesn't exist.
        if (!db.objectStoreNames.contains(this.storeName)) {
          const store = db.createObjectStore(this.storeName, {
            keyPath: "id",
            autoIncrement: true,
          });

          // Make index
          const dbIndex = [
            "word",
            "phonetic",
            "phonetics",
            "origin",
            "meanings",
          ];
          for (const d_name of dbIndex) {
            if (d_name === "word") {
              store.createIndex(d_name, d_name, { unique: true });
            } else {
              store.createIndex(d_name, d_name);
            }
          }
        }
      };
    });
  }

  // Check is DB opened
  private async ensureOpen(): Promise<IDBDatabase> {
    if (!this.db) await this.open();

    if (this.db) {
      return this.db;
    } else {
      throw new Error("Something went wrong in ensureOpen()");
    }
  }

  // Create: add data
  async create(data: DictApiResponseCase): Promise<number> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readwrite");
      const store = transaction.objectStore(this.storeName);

      const saveData: VocabDataType = {
        word: data.word,
        data: data,
        added_at: new Date().toISOString(),
        last_questioned_at: "",
        correct_count: 0,
        question_count: 0,
      };
      const request = store.add(saveData);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result as number);
    });
  }

  // Read: get data by ID
  async read(id: number): Promise<T | undefined> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readonly");
      const store = transaction.objectStore(this.storeName);
      const request = store.get(id);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  // Read: get all data
  async readAll(): Promise<T[]> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readonly");
      const store = transaction.objectStore(this.storeName);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  // Read: get data by condition
  async readWhere(condition: (item: T) => boolean): Promise<T[]> {
    const allData = await this.readAll();
    return allData.filter(condition);
  }

  // Update: update data
  async update(id: number, data: Partial<T>): Promise<void> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readwrite");
      const store = transaction.objectStore(this.storeName);

      // Get existing data
      const getRequest = store.get(id);

      getRequest.onerror = () => reject(getRequest.error);
      getRequest.onsuccess = () => {
        const existingData = getRequest.result;
        if (!existingData) {
          reject(new Error(`Record with id ${id} not found`));
          return;
        }

        // Merge & save data
        const updatedData = { ...existingData, ...data, id };
        const putRequest = store.put(updatedData);

        putRequest.onerror = () => reject(putRequest.error);
        putRequest.onsuccess = () => resolve();
      };
    });
  }

  // Delete: delete data
  async delete(id: number): Promise<void> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readwrite");
      const store = transaction.objectStore(this.storeName);
      const request = store.delete(id);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  // Delete: delete all data
  async deleteAll(): Promise<void> {
    const db = await this.ensureOpen();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.storeName], "readwrite");
      const store = transaction.objectStore(this.storeName);
      const request = store.clear();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  // close database
  close(): void {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }

  // delete database
  static async deleteDatabase(dbName: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.deleteDatabase(dbName);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
      request.onblocked = () => {
        console.warn(`Database ${dbName} deletion blocked`);
      };
    });
  }
}

// // 使用例
// export class UserManager extends IndexedDBManager<User> {
//   constructor() {
//     super("MyAppDB", "users", 1);
//   }

//   // カスタムメソッド: 名前でユーザーを検索
//   async findByName(name: string): Promise<User[]> {
//     return this.readWhere((user) =>
//       user.name.toLowerCase().includes(name.toLowerCase()),
//     );
//   }

//   // カスタムメソッド: 年齢範囲でユーザーを検索
//   async findByAgeRange(minAge: number, maxAge: number): Promise<User[]> {
//     return this.readWhere((user) => user.age >= minAge && user.age <= maxAge);
//   }
// }

// // 使用例
// async function example() {
//   const userManager = new UserManager();

//   try {
//     // ユーザーを作成
//     const userId = await userManager.create({
//       name: "John Doe",
//       email: "john@example.com",
//       age: 30,
//       createdAt: new Date(),
//     });
//     console.log("Created user with ID:", userId);

//     // ユーザーを読取
//     const user = await userManager.read(userId);
//     console.log("Retrieved user:", user);

//     // ユーザーを更新
//     await userManager.update(userId, { age: 31 });
//     console.log("User updated");

//     // 全ユーザーを取得
//     const allUsers = await userManager.readAll();
//     console.log("All users:", allUsers);

//     // 名前で検索
//     const foundUsers = await userManager.findByName("John");
//     console.log("Users found by name:", foundUsers);

//     // ユーザーを削除
//     await userManager.delete(userId);
//     console.log("User deleted");
//   } catch (error) {
//     console.error("Error:", error);
//   } finally {
//     // データベースを閉じる
//     userManager.close();
//   }
// }
