import { responsesCollection } from '../../lib/mongodb';

const QUESTION_COUNT = 15;

function cleanLocation(location) {
  if (!location) return null;

  const latitude = Number(location.latitude);
  const longitude = Number(location.longitude);
  const accuracy = Number(location.accuracy);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  ) {
    return null;
  }

  if (
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return {
    permission: 'granted',
    latitude,
    longitude,
    accuracy: Number.isFinite(accuracy)
      ? accuracy
      : null,
    altitude: Number.isFinite(Number(location.altitude))
      ? Number(location.altitude)
      : null,
    altitudeAccuracy: Number.isFinite(Number(location.altitudeAccuracy))
      ? Number(location.altitudeAccuracy)
      : null,
    heading: Number.isFinite(Number(location.heading))
      ? Number(location.heading)
      : null,
    speed: Number.isFinite(Number(location.speed))
      ? Number(location.speed)
      : null,
    capturedAt: location.capturedAt
      ? new Date(location.capturedAt)
      : new Date(),
    address:
      typeof location.address === 'string'
        ? location.address.slice(0, 500)
        : '',
    addressDetails:
      location.addressDetails || null,
    mapsUrl:
      `https://www.google.com/maps?q=${latitude},${longitude}`,
  };
}

function cleanAnswers(answers) {
  const result = {};

  for (
    let i = 0;
    i < QUESTION_COUNT;
    i++
  ) {
    const value =
      Number(answers?.[i]);

    if (
      !Number.isInteger(value) ||
      value < 1 ||
      value > 5
    ) {
      return null;
    }

    result[i] = value;
  }

  return result;
}

export async function POST(request) {
  try {

    const body =
      await request.json();

    const level =
      typeof body?.level === 'string'
        ? body.level
            .trim()
            .slice(0, 80)
        : '';

    const answers =
      cleanAnswers(
        body?.answers
      );

    const location =
      cleanLocation(
        body?.location
      );

    if (
      !level ||
      !answers ||
      !location
    ) {
      return Response.json(
        {
          ok: false,
          error:
            'Datos inválidos'
        },
        {
          status: 400
        }
      );
    }

    const collection =
      await responsesCollection();

    const result =
      await collection.insertOne({
        level,
        answers,
        location,
        createdAt:
          new Date(),
        schemaVersion: 2,
      });

    return Response.json(
      {
        ok: true,
        id:
          result.insertedId
            .toString(),
        anonymous:
          false,
      },
      {
        status: 201,
      }
    );

  } catch (error) {

    console.error(
      '[POST /api/respuestas]',
      error
    );

    return Response.json(
      {
        ok: false,
        error:
          'Error interno del servidor'
      },
      {
        status: 500
      }
    );
  }
}