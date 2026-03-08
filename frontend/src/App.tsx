import { Viewer, Scene } from "resium";
import { Ion } from "cesium";

// If you create a free Cesium Ion account, put your token here later
// Ion.defaultAccessToken = 'YOUR_CESIUM_ION_TOKEN';

function App() {
  return (
    <Viewer 
      full 
      timeline={false} 
      animation={false} 
      baseLayerPicker={false}
      infoBox={false}
    >
      <Scene />
    </Viewer>
  );
}

export default App;