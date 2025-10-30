import React from 'react';
import { CssBaseline, Container, Paper, Typography, Button, Stack } from '@mui/material';
import Picker from 'react-mobile-picker';

function OneWheel({
  name,
  values,
  unit,
  value,
  setValue,
  wheelHeight,
  itemHeight,
  label,
}) {
  const step = (dir) => {
    const idx = values.indexOf(value[name]);
    const nextIdx = Math.min(values.length - 1, Math.max(0, idx + dir));
    if (nextIdx !== idx) setValue({ ...value, [name]: values[nextIdx] });
  };

  const onWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    step(e.deltaY > 0 ? 1 : -1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      step(e.key === 'ArrowDown' ? 1 : -1);
    }
  };

  return (
    <div
      onWheel={onWheel}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="spinbutton"
      aria-label={label || name}
      style={{
        outline: 'none',
        marginBottom: 28,
        overscrollBehavior: 'contain',
      }}
    >
      {/* Wheel area with side label + unit aligned to selected row */}
      <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
        <Picker
          className="wheel-picker"
          value={value}
          onChange={setValue}
          height={wheelHeight}
          itemHeight={itemHeight}
        >
          <Picker.Column name={name}>
            {values.map((v) => {
              const selected = value[name] === v;
              return (
                <Picker.Item key={v} value={v}>
                  <span
                    className={`wheel-item ${selected ? 'selected' : ''}`}
                    style={{
                      height: itemHeight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: selected ? 35 : 20,
                      opacity: selected ? 1 : 0.5,
                    }}
                  >
                    {v}
                  </span>
                </Picker.Item>
              );
            })}
          </Picker.Column>
        </Picker>

        {/* Left label aligned with selected row */}
        <div
          className="side-label"
          style={{
            position: 'absolute',
            left: '14%',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            fontSize: 16,
            fontWeight: 600,
            opacity: 0.9,
          }}
        >
          {label}
        </div>

        {/* Right unit aligned with selected row */}
        <div
          className="unit-label"
          style={{
            position: 'absolute',
            right: '14%',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        >
          {unit}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [value, setValue] = React.useState({ height: '159', weight: '58' });

  const heights = Array.from({ length: 61 }, (_, i) => String(140 + i)); // 140–200 cm
  const weights = Array.from({ length: 111 }, (_, i) => String(40 + i));  // 40–150 kg

  const wheelHeight = 220;
  const itemHeight = 48;

  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 3, bgcolor: '#0e0f10', color: 'white', borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={800} gutterBottom>
            Your height & weight?
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
            Let us know you better
          </Typography>

          {/* Stacked, independent wheels */}
          <OneWheel
            name="height"
            label="Height"
            values={heights}
            unit="cm"
            value={value}
            setValue={setValue}
            wheelHeight={wheelHeight}
            itemHeight={itemHeight}
          />

          <OneWheel
            name="weight"
            label="Weight"
            values={weights}
            unit="kg"
            value={value}
            setValue={setValue}
            wheelHeight={wheelHeight}
            itemHeight={itemHeight}
          />

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button variant="outlined" fullWidth onClick={() => setValue({ height: '159', weight: '58' })}>
              Reset
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={() => alert(`Saved: ${value.height} cm, ${value.weight} kg`)}
            >
              Continue
            </Button>
          </Stack>
        </Paper>
      </Container>
    </>
  );
}
