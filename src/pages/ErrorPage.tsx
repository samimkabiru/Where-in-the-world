import { Alert, Box } from '@chakra-ui/react';
import { isRouteErrorResponse, useRouteError } from 'react-router';

const ErrorPage = () => {
  const err = useRouteError();
  isRouteErrorResponse;
  return (
    <Box p={5}>
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title fontSize="3xl" mb={5}>
            Oops!
          </Alert.Title>
          <Alert.Description>
            {isRouteErrorResponse(err)
              ? 'This page does not exist'
              : 'An unexpected error has occurred'}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </Box>
  );
};

export default ErrorPage;
