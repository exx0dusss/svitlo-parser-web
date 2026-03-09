export type Result<T, E = Error> =
  | {
      ok: true;
      value: T;
    }
  | {
      ok: false;
      error: E;
    };

export function ok<T>(data: T): Result<T, never> {
  return { ok: true, value: data };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function isOk<T>(result: Result<T>): result is { ok: true; value: T } {
  return result.ok;
}

export function isErr<E>(
  result: Result<unknown, E>,
): result is { ok: false; error: E } {
  return !result.ok;
}
