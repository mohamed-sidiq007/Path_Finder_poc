'use server';

import {GraphQLClient} from 'graphql-request';
import {cookies} from 'next/headers';
import {config} from '@/utils/config';
import { DocumentNode } from '@apollo/client';

const graphqlClient = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  const endpoint = config?.API_URL ?? '';
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  // Only add Authorization header if token exists
  if (token) {
    headers.authorization = `Bearer ${token}`;
  }

  return new GraphQLClient(endpoint, {
    headers
  });
};

// class CustomResponse{
// 	public readonly message:string;
	
// 	constructor(message:string){
// 		this.message = message;
// 	}
	
// 	toJSON(){
// 		return {
// 			message: this.message,
//       extraAttributes: "Custom Response"
// 		}
// 	}
// }

export const fetchGraphQLQuery = async < T, V extends object = object >(
  query: string | DocumentNode,
  variables?: V
): Promise<T> => {
  try {
    const res = await (await graphqlClient()).request<T>(
      query,
      variables ?? ({} as V)
      
    );
    return res;
  } catch (error: any) {
    if (error?.response?.errors?.length) {
      throw new Error(error.response.errors[0].message);
    }
    throw new Error("Network Error");
    
  }
};



export const fetchGraphQLMutation = async < T, V extends Record<string, unknown> = Record<string, unknown> >(
  mutation: string | DocumentNode,  
  variables?: V
): Promise<any> => {
  try {
    const client = await graphqlClient();
    const res = await client.request<T>(mutation, variables ?? ({} as V));
    return res;  
  } catch (error: any) {
  if (error?.response?.errors?.length) {
    throw new Error(error.response.errors[0].message);
  }
  throw new Error("Network error");
}
};