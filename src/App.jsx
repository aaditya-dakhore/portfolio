import ShapeGrid from './components/backgrounds/ShapeGrid';

function App() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      <ShapeGrid
        squareSize={45}
        speed={1}
        direction="down"
        hoverTrailAmount={6}
      />
      <div className="relative z-10 flex items-center justify-center h-full pointer-events-none">
        <p className="text-white/40 text-sm tracking-wide">background preview — move your mouse around</p>
      </div>
    </div>
  );
}

export default App;
