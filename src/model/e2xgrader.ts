import { UUID } from '@lumino/coreutils';

/**
 * Namespace containing interfaces and constants related to E2x metadata.
 */
export namespace E2xGraderMetadata {
  export const E2XGRADER_METADATA_KEY: string = 'extended_cell';
  /**
   * Interface representing the structure of E2x metadata.
   */
  export interface IE2xGraderMetadata {
    /**
     * version of this metadata schema
     */
    schema_version?: string;

    /**
     * The type of the cell.
     * @default undefined
     */
    type?: string;

    /**
     * Additional options for the metadata.
     * @default {}
     */
    options?: any;

    /**
     * Metadata of the task to which this cell belongs
     * @default undefined
     */
    task?: IE2xGraderTaskMetadata;

    [key: string]: any;
  }

  /**
   * Interface representing the task-part of the e2xgrader-metadata
   */
  export interface IE2xGraderTaskMetadata {
    /**
     * id of the task
     */
    id: string;

    /**
     * human-readable name of the task
     */
    name: string;

    /**
     * id of the task that is parent of this task
     */
    parent_id?: string;

    /**
     * color of the task in hex-representation
     */
    color: string;

    /**
     * true if the task color has a high contrast with dark colors (e.g. as a text color on top)
     */
    is_light_color: boolean;
  }

  /**
   * Default values for E2x metadata.
   */
  export function getNewE2xGraderMetadata(): IE2xGraderMetadata {
    return {
      schema_version: '0.1',
      type: undefined,
      options: {}
    };
  }

  /**
   * centralized task-id generator to enforce a standardized id-format
   */
  export function getNewTaskId(): string {
    return UUID.uuid4();
  }

  export function getNewTaskMetadata(
    initialValues?: {
      id?: string;
      name?: string;
      parent_id?: string;
    } & (
      | {
          color: string;
          is_light_color: boolean;
        }
      | {
          color: undefined;
          is_light_color: undefined;
        }
    )
  ): E2xGraderMetadata.IE2xGraderTaskMetadata {
    return {
      id: initialValues?.id ?? getNewTaskId(),
      name: initialValues?.name ?? '',
      parent_id: initialValues?.parent_id ?? undefined,
      color: initialValues?.color ?? '',
      is_light_color: initialValues?.is_light_color ?? true
    };
  }
}

export interface IE2xGraderSubmissionResponse {
  success: boolean;
  value: string;
  hashcode?: string;
  timestamp?: string;
}
