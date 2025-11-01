import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Alert, Button, Container, Fieldset, Group, NumberInput, Stack, Title } from '@mantine/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Head } from '@unhead/react';

import Api from '../Api';

function CapacityManagement () {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const centerId = searchParams.get('centerId');
  const queryClient = useQueryClient();

  const { data: centerResponse } = useQuery({
    queryKey: ['treatment-center', centerId],
    queryFn: () => Api.treatmentCenters.get(centerId),
    enabled: !!centerId,
  });

  const center = centerResponse?.data;

  const [availableBeds, setAvailableBeds] = useState(0);
  const [reservedBeds, setReservedBeds] = useState(0);

  useEffect(() => {
    if (center) {
      setAvailableBeds(center.availableBeds);
      setReservedBeds(center.reservedBeds);
    }
  }, [center]);

  const updateMutation = useMutation({
    mutationFn: (data) => Api.treatmentCenters.update(centerId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['treatment-center', centerId] });
      queryClient.invalidateQueries({ queryKey: ['treatment-centers'] });
      navigate(`/provider${centerId ? `?centerId=${centerId}` : ''}`, { state: { flash: 'Capacity updated successfully!' } });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate({
      availableBeds,
      reservedBeds,
    });
  };

  if (!centerId) {
    return (
      <Container>
        <Alert color='red'>No treatment center selected. Please select a treatment center from the applications page.</Alert>
        <Button mt='md' onClick={() => navigate('/provider')}>Back to Applications</Button>
      </Container>
    );
  }

  if (!center) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Manage Capacity - {center.name}</title>
      </Head>
      <Container>
        <Title mb='md'>Manage Capacity - {center.name}</Title>
        <form onSubmit={handleSubmit}>
          <Fieldset disabled={updateMutation.isPending} variant='unstyled'>
            <Stack w={{ base: '100%', xs: 400 }}>
              {updateMutation.isError && (
                <Alert color='red'>{updateMutation.error?.message || 'Error updating capacity'}</Alert>
              )}
              <NumberInput
                label='Available Beds'
                value={availableBeds}
                onChange={(value) => setAvailableBeds(typeof value === 'number' ? value : 0)}
                min={0}
                required
              />
              <NumberInput
                label='Reserved Beds'
                value={reservedBeds}
                onChange={(value) => setReservedBeds(typeof value === 'number' ? value : 0)}
                min={0}
                required
              />
              <Group>
                <Button disabled={updateMutation.isPending} type='submit'>
                  Update Capacity
                </Button>
                <Button variant='subtle' onClick={() => navigate(`/provider${centerId ? `?centerId=${centerId}` : ''}`)}>
                  Cancel
                </Button>
              </Group>
            </Stack>
          </Fieldset>
        </form>
      </Container>
    </>
  );
}

export default CapacityManagement;

