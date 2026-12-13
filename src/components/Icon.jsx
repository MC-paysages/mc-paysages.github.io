import {
  Fence, Sprout, Scissors, Droplets, Sofa, Leaf, MessagesSquare, ClipboardCheck, Sparkles,
} from 'lucide-react'

const MAP = { Fence, Sprout, Scissors, Droplets, Sofa, Leaf, MessagesSquare, ClipboardCheck, Sparkles }

export default function Icon({ name, ...props }) {
  const Cmp = MAP[name] ?? Leaf
  return <Cmp {...props} />
}
