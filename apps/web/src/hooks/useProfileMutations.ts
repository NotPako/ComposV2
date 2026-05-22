import { useMutation } from '@apollo/client';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  DELETE_ACCOUNT_MUTATION,
  UPDATE_PROFILE_MUTATION,
} from '@/graphql/mutations/profile';
import { useAuth } from '@/hooks/useAuth';
import type { Instrument } from '@/graphql/generated/graphql';

interface UpdatePayload {
  email?: string;
  password?: string;
  avatar?: string;
  instrument?: Instrument;
}

export const useProfileMutations = () => {
  const { t } = useTranslation();
  const { logout, refetch } = useAuth();
  const [updateMutation, updateState] = useMutation(UPDATE_PROFILE_MUTATION);
  const [deleteMutation, deleteState] = useMutation(DELETE_ACCOUNT_MUTATION);

  const updateProfile = async (payload: UpdatePayload) => {
    const { data } = await updateMutation({ variables: payload });
    if (data?.updateProfile) {
      message.success(t('profile.saved'));
      await refetch();
    }
    return data?.updateProfile ?? null;
  };

  const deleteAccount = async () => {
    await deleteMutation();
    logout();
  };

  return {
    updateProfile,
    deleteAccount,
    loading: updateState.loading || deleteState.loading,
  };
};
