import { toast } from 'sonner';

type ApiHandlerOptions = {
  showSuccessToast?: boolean;
  onError?: (message: string, status?: number) => void;
};

export const handleApiResponse = (
  responseOrError: any,
  options: ApiHandlerOptions = {}
) => {

  const { showSuccessToast = true, onError } = options;

  /*
  ======================
  SUCCESS
  ======================
  */
  if (responseOrError?.status >= 200 &&
      responseOrError?.status < 300) {

    const message =
      responseOrError?.data?.message ??
      'Operation successful';

    if (showSuccessToast) {
      toast.success(message);
    }

    return {
      success: true,
      message,
      data: responseOrError?.data
    };
  }

  /*
  ======================
  ERROR
  ======================
  */
  const status = responseOrError?.response?.status;
  const message =
    responseOrError?.response?.data?.message ??
    'Unexpected error occurred';

  // 👉 let page decide how to show error
  if (onError) {
    onError(message, status);
  }

  return {
    success: false,
    message,
    status
  };
};