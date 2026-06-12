import { isAdminRequest } from '../../../lib/adminAuth';
import { responsesCollection } from '../../../lib/mongodb';

export async function GET() {
  if (!(await isAdminRequest())) {
    return Response.json({ ok: false, error: 'No autorizado' }, { status: 401 });
  }

  const collection = await responsesCollection();
  const items = await collection
    .find({}, { projection: { _id: 1, createdAt: 1, level: 1, answers: 1, location: 1 } })
    .sort({ createdAt: -1 })
    .limit(500)
    .toArray();

  return Response.json({
    ok: true,
    items: items.map((item) => ({ ...item, _id: item._id.toString() })),
  });
}
