import PageHeader from '../../components/ui/PageHeader';
import Chip from '../../components/ui/Chip';
import Button from '../../components/ui/Button';
import { useAppData } from '../../hooks/useAppData';
import { CATEGORIES } from '../../constants/categories';
import { ROUTES } from '../../constants/routes';
import './InterestsPage.css';

export default function InterestsPage() {
  const { state, toggleInterest } = useAppData();

  return (
    <>
      <PageHeader title="Mis intereses" subtitle="Elige los temas que quieres ver en tus recomendaciones." />
      <div className="interest-grid">
        {CATEGORIES.map(({ name, icon }) => (
          <Chip key={name} active={state.interests.includes(name)} onClick={() => toggleInterest(name)}>
            {icon}&nbsp; {name}
          </Chip>
        ))}
      </div>
      <Button to={ROUTES.HOME}>Ver mis recomendaciones →</Button>
    </>
  );
}
