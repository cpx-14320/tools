import { ObjectId, type Filter } from "mongodb";
import { getDb } from "../mongodb";

export type HeroBannerPage = "home" | "settings";

interface HeroBannerDoc {
  _id: ObjectId;
  userId: ObjectId;
  /** 舊版無 page 的資料為首頁主視覺。 */
  page?: HeroBannerPage;
  title: string;
  caption: string;
  image: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface HeroBannerDTO {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface HeroBannerInput {
  id?: string;
  title: string;
  caption: string;
  image: string;
}

function toDTO(doc: HeroBannerDoc): HeroBannerDTO {
  return { id: doc._id.toHexString(), title: doc.title, caption: doc.caption, image: doc.image };
}

function pageFilter(userId: ObjectId, page: HeroBannerPage): Filter<HeroBannerDoc> {
  return page === "home"
    ? { userId, $or: [{ page: "home" }, { page: { $exists: false } }] }
    : { userId, page };
}

export async function listHeroBanners(userId: ObjectId, page: HeroBannerPage = "home"): Promise<HeroBannerDTO[]> {
  const db = await getDb();
  const docs = await db.collection<HeroBannerDoc>("transit.heroBanners").find(pageFilter(userId, page)).sort({ order: 1 }).toArray();
  return docs.map(toDTO);
}

/** 各頁主視覺編輯器以完整圖片與對話清單同步該帳號的頁面設定。 */
export async function syncHeroBanners(userId: ObjectId, items: HeroBannerInput[], page: HeroBannerPage = "home"): Promise<HeroBannerDTO[]> {
  const db = await getDb();
  const collection = db.collection<HeroBannerDoc>("transit.heroBanners");

  const scope = pageFilter(userId, page);
  const existing = await collection.find(scope).toArray();
  const existingIds = new Set(existing.map((d) => d._id.toHexString()));
  const keepIds = new Set(items.filter((item) => item.id).map((item) => item.id as string));

  const toDelete = [...existingIds].filter((id) => !keepIds.has(id));
  if (toDelete.length > 0) {
    await collection.deleteMany({ ...scope, _id: { $in: toDelete.map((id) => new ObjectId(id)) } });
  }

  const now = new Date();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.id && existingIds.has(item.id)) {
      await collection.updateOne(
        { ...scope, _id: new ObjectId(item.id) },
        { $set: { page, title: item.title, caption: item.caption, image: item.image, order: i, updatedAt: now } },
      );
    } else {
      await collection.insertOne({
        _id: new ObjectId(),
        userId,
        page,
        title: item.title,
        caption: item.caption,
        image: item.image,
        order: i,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  return listHeroBanners(userId, page);
}
