import { useParams } from 'react-router-dom';
import ProfileHero from '../../components/organizer/ProfileHero';
import EventGrid from '../../components/events/EventGrid';
import Button from '../../components/ui/Button';
import { useAppData } from '../../hooks/useAppData';
import { isOwnOrganizer, organizerName } from '../../utils/eventSelectors';

const DEFAULT_COLOR = '#522bb8';

export default function OrganizerPage() {
  const { name } = useParams(); // React Router ya decodifica el parámetro
  const { state, toggleFollow } = useAppData();
  const isOwn = isOwnOrganizer(name);
  const following = state.follows.includes(name);

  return (
    <>
      <ProfileHero
        name={organizerName(state, name)}
        description={isOwn ? state.profile.description : 'Descubre los próximos planes de este organizador.'}
        color={isOwn ? state.profile.color : DEFAULT_COLOR}
        action={
          <Button variant="yellow" onClick={() => toggleFollow(name)}>
            {following ? '✓ Siguiendo' : '+ Seguir'}
          </Button>
        }
      />
      <h2>Planes publicados</h2>
      <div className="section">
        <EventGrid events={state.events.filter((event) => event.organizer === name)} />
      </div>
    </>
  );
}
