// Déclarations Node.js pour permettre l'utilisation de require
declare var require: {
  (id: string): any;
  resolve: (id: string) => string;
  cache: any;
  extensions: any;
  main: any;
};
