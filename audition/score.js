// Eustache Du Caurroy, Fantasie VIII (1610). Transcribed and arranged from
// Pierre Gouin, Les Éditions Outremontaises (2013), IMSLP #286481.
// https://imslp.org/wiki/Fantasie_8_(Du_Caurroy,_Eustache)
// This transcription and both arrangements: CC BY-SA 4.0
// https://creativecommons.org/licenses/by-sa/4.0/
// One line per printed bar. Parts: Dessus | Haute-contre | Taille | Basse.
// Durations in eighths (default 2). Dash = rest, ~ ties into the next bar.
// The final fermata is held for a breve.
const music = `
-:8 -:4 C4:4 | -:16 | C3:4 E3:4 G3:4 - A3~ | -:16
E4:4 G4:4 - A4:4 C5 | -:16 | A3 C4 B3 C4:3 A3:1 D4 F4 E4~ | -:16
B4 C5:4 C4 D4 E4 F4:4 | -:16 | E4:1 D4:1 C4:1 B3:1 A3:3 G3:1 F3 E3 D3 A3~ | -:16
E4:4 D4:4 - A4 G4:1 F4:1 E4:1 D4:1 | -:4 G3:4 A3:4 C4:4 | A3:1 G3:1 C4:4 B3 C4 F3 E3 A3~ | -:16
C4:4 F4 E4 G4 G4:4 D4 | - A3:4 C4 B3 C4:4 B3 | A3:1 G3:1 F3:1 E3:1 D3 C3 E3:4 D3 G3 | -:8 -:4 G2:4
-:4 G4:4 A4:4 C5:4 | C4:4 - C4 C4:3 D4:1 E4 C4 | E3 F3:4 E3 F3:4 E3 A3 | A2:4 C3:4 - A2:4 F3
C4:4 D4 F4:4 E4:4 A4 | -:8 G3:4 A3:4 | G3 A3 A3:3 B3:1 C4:4 - F3~ | E3 F3:4 D3 C3:4 -:4
G4:4 -:4 - D4 F4 E4 | C4:4 B3 E4 D4 G4 -:4 | F3 E3 G3:3 A3:1 B3 B3 C4:4 | C3:4 E3:4 G3:4 A3 C4
G4:3 F4:1 E4:4 A4:4 G4:4 | -:8 C4:4 E4:4 | -:8 - A3 C4:4 | B3 C4:3 B3:1 A3:3 G3:1 F3 - C3
-:4 D4:3 E4:1 F4 C4 D4 E4 | G4:4 -:4 -:4 - G3 | B3 C4:4 Bb3 A3 A3:4 C4 | E3:4 G3:4 D3 F3:4 E3
F4:4 E4 E4:4 G4 -:4 | A3:4 C4:4 - E4 D4 E4 | F3:4 G3 A3 G3 E3 G3:4 | D3 D3 C3 A2 C3:4 B2 C3
- C4 E4:4 G4:8 | A3:4 C4 C4:4 B3 E4:4 | F3:4 E3:4 D3:4 C3:4 | D3 A2:3 B2:1 C3 G2:4 - G3
-:8 -:4 - C4 | C4:4 D4 E4 C4 F4:4 E4 | -:4 - G3 A3:4 C4:4 | A3 F3:4 E3 F3 D3 A3:4
D4:4 F4:4 E4 C4 D4 E4 | -:16 | B3 G3 A3 B3 C4 A3 G3:3 F3:0.5 E3:0.5 | -:16
F4:4 E4:4 - G4 A4:4 | -:4 C4:4 D4:4 F4:4 | D3:1 E3:1 F3:1 G3:1 A3:1 B3:1 C4:4 Bb3 A3 D4 | -:8 G3:4 D3:4
C5:4 - A4:4 C5 B4 C5~ | E4 C4:4 F4:4 E4 - E4 | C4 A3:3 B3:1 C4 -:4 G3:4 | A3:3 G3:1 F3:3 E3:1 D3 C3 E3:4
C5:1 B4:1 A4 G4 A4:3 G4:1 F4 -:4 | C4 D4 E4 A3 C4 D4 E4 E4 | A3:4 C4:4 A3:4 C4:4 | F3:4 E3 F3:3 E3:1 D3 A2:1 B2:1 C3:1 D3:1
-:8 - C5:3 B4:1 A4 | G4:4 F#4 G4 E4:4 - C4~ | B3 G3 A3 B3 C4 G3 A3 F3 | E3:4 D3:4 C3:4 -:4
G4 F4 E4:4 -:8 | C4:1 B3:1 A3 G3 G4:3 F4:1 E4 D4 E4 | E3 F3 C4:4 B3 G3 -:4 | -:4 C3:4 E3:4 G3:4
C4:4 E4:4 G4:4 A4:4 | F4 E4 - C4 D4 E4 A3 F4 | -:4 C4:4 B3 C4:4 D4 | A3 C4:3 B3:1 A3 G3 E3 F3 D3
C5:3 B4:1 A4 G4 F4:4 E4:4 | E4 C4 D4 G3 A3:3 B3:1 C4:4 | E4:4 - C4:4 F3 G3 A3 | A3:3 G3:1 F3 E3 F3 D3 C3:4
G4:4 A4 C5:3 B4:1 A4 G4 A4 | - E4 D4 E4 F4:4 E4 C4 | E3:4 -:4 -:8 | -:16
F4:4 E4:4 G4:3 A4:1 B4:4 | D4 A3:3 B3:1 C4:1 A3:1 B3 C4 D4 E4 | -:8 -:4 G3:4 | -:16
E4 A4 G4 G4:4 G4 F4 E4 | C4:3 D4:1 E4 E4 D4 E4 C4 C4~ | A3:4 C4:4 B3 C4 A3:3 G3:1 | -:16
A4 A4:4 G4:4 F4 E4:4 | C4 F4:4 E4 D4 A3 G3 G3~ | F3:4 C4:3 B3:1 A3 D4:4 C4~ | -:8 D3:4 E3:4
D4:4 G4:4 G4:4 -:4 | G3 D4 E4 E4:4 D4 B3 G4~ | C4 B3:4 C4 -:4 G3:4 | G3:3 F3:1 E3:1 D3:1 C3:4 B2 E3:4
-:16 | G4 F4 E4 E4:4 G4:4 F#4 | A3:4 C4 C4:4 B3 A3:4 | D3:4 A2:3 B2:1 C3 G2 D3:4
-:8 G4:4 A4:4 | G4 D4:4 D4 E4:3 D4:1 C4 F4 | G3 B3:4 B3:4 C4 A3:4 | G2:4 G3:3 F3:1 E3:1 D3:1 C3 F3 D3
C5:4 - C4 E4:4 G4:4 | E4 C4:4 A3 G3:4 - C4~ | -:8 - C4 B3 E4~ | A3:3 G3:1 F3:1 E3:1 F3 C3:4 - C3
A4:4 C5:3 B4:1 A4 G4 F4 E4 | C4 A3 G3 A3:3 B3:1 C4 A3 G3 | E4 D4 E4 C4 D4 E4 - C4~ | F3:4 E3 F3:4 C3 D3 E3
A4:4 - C4 D4 E4 F4 E4~ | - A3 C4:4 -:4 - A3 | C4:1 A3:1 F4 E4:4 - G3 A3 C4~ | F3 D3 A3:3 G3:1 F3 E3 D3 A2
E4 D4 E4:4 -:4 - G4~ | A3:3 B3:1 C4 B3 E4:4 D4:4 | C4:1 B3:1 A3:4 G3:4 A3 B3:4 | F3:4 E3:3 D3:1 C3:4 G3:4
G4 F4 E4 C5:4 B4 G4:3 A4:1 | G3 A3:1 B3:1 C4:1 D4:1 E4:1 F4:1 G4:4 - E4 | C4:4 - C4 D4 E4:3 D4:1 C4 | E3 F3 A3:4 G3:4 -:4
B4 C5:4 B4 C5 G4:3 F4:1 E4 | D4 C4 D4:4 E4:3 D4:1 C4:4 | G3 A3 G3:8 -:4 | -:8 C3:4 E3 G3~
D4 C4 F4:3 G4:1 A4 G4 F4:4 | B3 C4 - C4 F4 E4 - A3~ | G3:4 A3:4 C4:4 A3 D4~ | G3:1 F3:1 E3 D3 F3:4 C3 D3:4
E4 A4 G4:4 E4:4 - G4 | A3 E4:4 D4 C4:4 B3:4 | D4 C4 - G3 G3 C3 D3:4 | A2:3 B2:1 C3 B2 C3 A2 G2:4
G4 C4:4 D4 E4:4 G4:4 | C4 G3 A3:4 -:8 | E3:4 F3:4 E3 C4 B3 C4 | C3:4 -:4 -:8
F4:4 E4:4 G4:3 A4:1 B4 C5 | -:4 - C4 D4 E4 G4:4 | A3 D4 C4 A3 B3 C4 D4 E4 | -:8 G3:4 G3 C3
A4 G4 -:4 G4:4 G4 C4 | F4 E4:4 D4 E4:6 E4 | A3 C4:4 B3:1 A3:1 C4 B3 E3:1 F3:1 G3:1 A3:1 | D3 E3 F3:4 E3:3 D3:1 C3:4
D4 E4 F4:4 E4:4 -:4 | -:4 A3 B3 C4:4 C4 G3:1 A3:1 | B3:1 G3:1 C4 F3:4 G3 A3 E3:4 | B2 A2 D3:4 C3 A2:3 B2:1 C3
-:8 D4:4 D4 E4 | B3:1 C4:1 D4 G3 C4:4 B3 B3:3 C4:1 | D3:4 E3:4 G3:4 - G3 | G2 B2 C3 A2 G2 G3:3 F3:1 E3
F4 E4:4 D4 C4:3 D4:1 E4 D4~ | D4 E4 A3 A3:4 G3:3 A3:1 B3:1 C4:1 | A3:4 F3:4 E3:4 - G3~ | D3 C3 D3:4 A2 C3:4 G2
D4 C4:3 B3:1 B3 C4:16 | D4 G3:4 D4 E4:16 | G3:1 F3:1 E3 D3 G3 C3:16 | B2 C3 G2:4 C3:16
`;
