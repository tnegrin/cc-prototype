import { Link } from 'react-router';
import { Button, Container, Stack, Text, Title } from '@mantine/core';
import { Head } from '@unhead/react';

function NotFound () {
  return (
    <>
      <Head>
        <title>404 - Page Not Found</title>
      </Head>
      <Container>
        <Stack align='center' gap='md' mt='xl'>
          <Title order={1} size='3rem'>404</Title>
          <Title order={2}>Page Not Found</Title>
          <Text c='dimmed'>
            The page you're looking for doesn't exist.
          </Text>
          <Button component={Link} to='/' variant='filled'>
            Go Home
          </Button>
        </Stack>
      </Container>
    </>
  );
}

export default NotFound;

