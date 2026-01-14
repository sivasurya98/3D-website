import { Box } from '@react-three/drei'

export default function Model() {
  return (
    <Box args={[1, 1, 1]}>
      <meshStandardMaterial color="orange" />
    </Box>
  )
}