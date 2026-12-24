import { useSelector, useDispatch } from 'react-redux';
import { addApple, eatApple } from '../appleSlice';

function Redux() {
  // 1. ஃபிரிட்ஜைத் திறந்து பார்க்கிறோம் (See)
  const appleCount = useSelector((state) => state.fridge.apples);

  // 2. ஆப்பிளை மாற்ற ஆணை அனுப்புகிறோம் (Do)
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>🍎 My Redux Fridge</h2>
      <h1>Apples in Fridge: {appleCount}</h1>

      <button onClick={() => dispatch(addApple())} style={{ padding: "10px", marginRight: "10px" }}>
        + Add 1 Apple
      </button>

      <button onClick={() => dispatch(eatApple())} style={{ padding: "10px" }}>
        - Eat 1 Apple
      </button>
    </div>
  );
}

export default Redux;
