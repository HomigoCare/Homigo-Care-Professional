import { useApp } from '../context/AppContext';
import {
  DefaultHomeView,
  EditorialHomeView,
  ExecutiveHomeView,
  GlassHomeView,
  HumanistHomeView,
  SwissHomeView,
} from '../components/HomeDesigns';

export function HomePage() {
  const { design } = useApp();

  switch (design) {
    case 'editorial':
      return <EditorialHomeView />;
    case 'swiss':
      return <SwissHomeView />;
    case 'humanist':
      return <HumanistHomeView />;
    case 'executive':
      return <ExecutiveHomeView />;
    case 'glass':
      return <GlassHomeView />;
    case 'default':
    default:
      return <DefaultHomeView />;
  }
}
