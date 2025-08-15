
import { useEffect, useReducer } from 'react';
import { fetchLaunches2020 } from './utils/fetchLaunches';
import { launchReducer } from './store/launchReducer';
import type { Launch } from './types/spacex';
import { LaunchCard } from './components/LaunchCard';
import { Modal } from './components/Modal';
import { Container, SimpleGrid, Title, Loader, Alert } from '@mantine/core';
import appClasses from './App.module.css';

function App() {
  const initialState = {
    launches: [],
    selectedLaunch: null,
    loading: true,
    error: null,
  };

  const [state, dispatch] = useReducer(launchReducer, initialState);

  useEffect(() => {
    fetchLaunches2020()
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((err) => dispatch({ type: 'FETCH_ERROR', payload: err.message }));
  }, []);

  const openModal = (launch: Launch) => {
    dispatch({ type: 'SELECT_LAUNCH', payload: launch });
  };

  const closeModal = () => {
    dispatch({ type: 'CLOSE_MODAL' });
  };

  return (
    <Container py="xl">
      <Title order={1} mb="xl" ta="center">
        SpaceX Launches 2020
      </Title>

      {state.loading && (
        <div className={appClasses.center}>
          <Loader />
        </div>
      )}

      {state.error && (
        <Alert color="red" title="Error" mb="xl">
          {state.error}
        </Alert>
      )}

      {!state.loading && !state.error && (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {state.launches.map((launch) => (
            <LaunchCard
              key={`${launch.flight_number}-${launch.mission_name}`}
              launch={launch}
              onSelect={openModal}
            />
          ))}
        </SimpleGrid>
      )}

      {state.selectedLaunch && (
        <Modal launch={state.selectedLaunch} onClose={closeModal} />
      )}
    </Container>
  );
}

export default App;