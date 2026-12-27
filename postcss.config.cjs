module.exports = {
  plugins: [
    require('tailwindcss')({
      content: ['./src/components/ImageSlider.jsx'],
      corePlugins: { preflight: false },
    }),
  ],
};
