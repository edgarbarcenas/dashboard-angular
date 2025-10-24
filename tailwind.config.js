module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./src/app/presentation/**/*.{html,ts,css}",
    "./src/app/domain/**/*.ts",
    "./src/app/application/**/*.ts",
    "./src/app/infrastructure/**/*.ts",
  ],
  theme: {
    extend: {
      animation: {
        'spin': 'spin 1s linear infinite',
      },
    },
  },
  plugins: [],
};
