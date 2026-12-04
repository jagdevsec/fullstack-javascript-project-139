import filter from "leo-profanity";

// leo-profanity trae por defecto el diccionario en inglés. Las palabras prohibidas
// se sustituyen por asteriscos antes de enviar el texto al servidor.
export const cleanText = (text) => filter.clean(text);
