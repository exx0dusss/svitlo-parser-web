import { parseAsArrayOf, parseAsInteger, parseAsString } from "nuqs/server";

export const paginationParsers = {
  page: parseAsInteger.withDefault(1),
  size: parseAsInteger.withDefault(10),
  sort: parseAsArrayOf(parseAsString).withDefault([]),
};

export const searchParsers = {
  search: parseAsString.withDefault(""),
};

export const globalParsers = {
  ...paginationParsers,
  ...searchParsers,
};
