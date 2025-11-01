import { useState } from 'react';
import { Alert, Button, Container, Fieldset, Group, NumberInput, Stack, Textarea, TextInput, Title } from '@mantine/core';
import { isNotEmpty, useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { Head } from '@unhead/react';

import Api from '../../Api';

function CreateTreatmentCenter () {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      location: '',
      contactInfo: '',
      availableBeds: 0,
      reservedBeds: 0,
      eligibilityCriteria: '',
      servicesOffered: '',
      exclusionList: '',
      updateMethod: '',
    },
    validate: {
      name: isNotEmpty('Name is required.'),
      location: isNotEmpty('Location is required.'),
      contactInfo: isNotEmpty('Contact info is required.'),
    },
  });

  const onSubmitMutation = useMutation({
    mutationFn: (values) => Api.treatmentCenters.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['treatment-centers'] });
      navigate('/admin/treatment-centers', { state: { flash: 'Treatment center created successfully!' } });
    },
    onError: (errors) => form.setErrors(errors),
    onSettled: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  });
  const [success, setSuccess] = useState(false);

  return (
    <>
      <Head>
        <title>Create Treatment Center</title>
      </Head>
      <Container>
        <Title mb='md'>Create Treatment Center</Title>
        <form onSubmit={form.onSubmit((values) => {
          setSuccess(false);
          // Convert empty strings to null for optional fields
          const cleanedValues = {
            ...values,
            eligibilityCriteria: values.eligibilityCriteria?.trim() || null,
            servicesOffered: values.servicesOffered?.trim() || null,
            exclusionList: values.exclusionList?.trim() || null,
            updateMethod: values.updateMethod?.trim() || null,
          };
          onSubmitMutation.mutateAsync(cleanedValues);
        })}>
          <Fieldset disabled={onSubmitMutation.isPending} variant='unstyled'>
            <Stack w={{ base: '100%', xs: 600 }}>
              {form.errors?._form && <Alert color='red'>{form.errors._form}</Alert>}
              {success && <Alert>Treatment center created successfully!</Alert>}
              <TextInput
                {...form.getInputProps('name')}
                key={form.key('name')}
                label='Name'
                required
              />
              <TextInput
                {...form.getInputProps('location')}
                key={form.key('location')}
                label='Location'
                required
              />
              <TextInput
                {...form.getInputProps('contactInfo')}
                key={form.key('contactInfo')}
                label='Contact Info'
                required
              />
              <Group grow>
                <NumberInput
                  {...form.getInputProps('availableBeds')}
                  key={form.key('availableBeds')}
                  label='Available Beds'
                  min={0}
                />
                <NumberInput
                  {...form.getInputProps('reservedBeds')}
                  key={form.key('reservedBeds')}
                  label='Reserved Beds'
                  min={0}
                />
              </Group>
              <Textarea
                {...form.getInputProps('eligibilityCriteria')}
                key={form.key('eligibilityCriteria')}
                label='Eligibility Criteria'
                rows={3}
              />
              <Textarea
                {...form.getInputProps('servicesOffered')}
                key={form.key('servicesOffered')}
                label='Services Offered'
                rows={3}
              />
              <Textarea
                {...form.getInputProps('exclusionList')}
                key={form.key('exclusionList')}
                label='Exclusion List'
                rows={3}
              />
              <TextInput
                {...form.getInputProps('updateMethod')}
                key={form.key('updateMethod')}
                label='Update Method'
              />
              <Group>
                <Button disabled={onSubmitMutation.isPending} type='submit'>Create Treatment Center</Button>
                <Button variant='subtle' onClick={() => navigate('/admin/treatment-centers')}>Cancel</Button>
              </Group>
            </Stack>
          </Fieldset>
        </form>
      </Container>
    </>
  );
}

export default CreateTreatmentCenter;

