import{$ as e,A,Et as n,H as r,J as i,L as a,Q as d,Rt as s,at as c,it as l,nt as u,o,on as f,qt as p,st as m,tn as h,tt as g,wt as _}from"./index-CUZ6ZT8g.js";var v={key:0,class:`lab-reference`},y={class:`lab-ref-content`},b={key:0,class:`lab-picker`},x={key:1,class:`lab-ref-id`},S={key:0},C={key:0},w={key:0},T={key:1},E={key:1,class:`lab-meta`},D=JSON.parse(`{
  "prompt-composer": {
    "PromptComposer": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "blobTranslucent",
          "boolean",
          false
        ],
        [
          "isLoading",
          "boolean",
          false
        ],
        [
          "loadingText",
          "string",
          false
        ],
        [
          "loadingStaggerSec",
          "number",
          false
        ],
        [
          "loadingCharDurationSec",
          "number",
          false
        ],
        [
          "showAttach",
          "boolean",
          false
        ],
        [
          "autoGrow",
          "boolean",
          false
        ],
        [
          "maxAutoGrowPx",
          "number",
          false
        ],
        [
          "readOnly",
          "boolean",
          false
        ],
        [
          "readonly",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(s: string) => any"
        ],
        [
          "update:modelValue",
          "(s: string) => any"
        ],
        [
          "update:value",
          "(s: string) => any"
        ],
        [
          "send",
          "(s: string) => any"
        ],
        [
          "attach",
          "() => any"
        ]
      ],
      "slots": [
        "attachments",
        "avatar",
        "tools",
        "actions"
      ],
      "slotProps": {
        "actions": [
          "canSend",
          "send"
        ]
      }
    },
    "PromptTextarea": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "blobTranslucent",
          "boolean",
          false
        ],
        [
          "isLoading",
          "boolean",
          false
        ],
        [
          "loadingText",
          "string",
          false
        ],
        [
          "loadingStaggerSec",
          "number",
          false
        ],
        [
          "loadingCharDurationSec",
          "number",
          false
        ],
        [
          "showAttach",
          "boolean",
          false
        ],
        [
          "autoGrow",
          "boolean",
          false
        ],
        [
          "maxAutoGrowPx",
          "number",
          false
        ],
        [
          "readOnly",
          "boolean",
          false
        ],
        [
          "readonly",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(s: string) => any"
        ],
        [
          "update:modelValue",
          "(s: string) => any"
        ],
        [
          "update:value",
          "(s: string) => any"
        ],
        [
          "send",
          "(s: string) => any"
        ],
        [
          "attach",
          "() => any"
        ]
      ],
      "slots": [
        "attachments",
        "avatar",
        "tools",
        "actions"
      ],
      "slotProps": {
        "actions": [
          "canSend",
          "send"
        ]
      }
    }
  },
  "halo-search": {
    "HaloSearchInput": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "blobTranslucent",
          "boolean",
          false
        ],
        [
          "isLoading",
          "boolean",
          false
        ],
        [
          "loadingText",
          "string",
          false
        ],
        [
          "loadingStaggerSec",
          "number",
          false
        ],
        [
          "loadingCharDurationSec",
          "number",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "readOnly",
          "boolean",
          false
        ],
        [
          "readonly",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(s: string) => any"
        ],
        [
          "search",
          "(s: string) => any"
        ],
        [
          "clear",
          "() => any"
        ],
        [
          "update:modelValue",
          "(s: string) => any"
        ],
        [
          "update:value",
          "(s: string) => any"
        ]
      ],
      "slots": [
        "leading",
        "trailing"
      ]
    },
    "DeletedTextBlurReveal": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "animatedIndexes",
          "number[]",
          false
        ],
        [
          "reduceMotion",
          "boolean",
          false
        ],
        [
          "textClassName",
          "string",
          false
        ],
        [
          "clipDurationMs",
          "number",
          false
        ],
        [
          "blurPx",
          "number",
          false
        ],
        [
          "saturatePercent",
          "number",
          false
        ],
        [
          "showSweep",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "prompt-library": {
    "PromptLibrary": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string[]",
          false
        ],
        [
          "value",
          "string[]",
          false
        ],
        [
          "defaultValue",
          "string[]",
          false
        ],
        [
          "prompts",
          "LibraryEntry[]",
          false
        ],
        [
          "instructions",
          "LibraryEntry[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "select",
          "(...args: any[]) => any"
        ],
        [
          "insert",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:prompts",
          "(...args: any[]) => any"
        ],
        [
          "promptsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:instructions",
          "(...args: any[]) => any"
        ],
        [
          "instructionsChange",
          "(...args: any[]) => any"
        ],
        [
          "copyError",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibraryTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibraryContent": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibrarySearch": {
      "props": [
        [
          "placeholder",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "PromptLibraryList": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibraryEmpty": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryGroup": {
      "props": [
        [
          "heading",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibrarySeparator": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryItem": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "disablePreview",
          "boolean",
          false
        ],
        [
          "prompt",
          "LibraryEntry",
          false
        ],
        [
          "instruction",
          "LibraryEntry",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "entry",
          "active"
        ]
      }
    },
    "PromptLibraryItemTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryItemDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryHoverCard": {
      "props": [
        [
          "prompt",
          "LibraryEntry",
          false
        ],
        [
          "instruction",
          "LibraryEntry",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PromptLibraryCreateTrigger": {
      "props": [
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibraryCreateDialog": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "PromptLibraryWidget": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string[]",
          false
        ],
        [
          "value",
          "string[]",
          false
        ],
        [
          "defaultValue",
          "string[]",
          false
        ],
        [
          "prompts",
          "LibraryEntry[]",
          false
        ],
        [
          "instructions",
          "LibraryEntry[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "select",
          "(...args: any[]) => any"
        ],
        [
          "insert",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:prompts",
          "(...args: any[]) => any"
        ],
        [
          "promptsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:instructions",
          "(...args: any[]) => any"
        ],
        [
          "instructionsChange",
          "(...args: any[]) => any"
        ],
        [
          "copyError",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    }
  },
  "ai-instructions": {
    "Instructions": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string[]",
          false
        ],
        [
          "value",
          "string[]",
          false
        ],
        [
          "defaultValue",
          "string[]",
          false
        ],
        [
          "prompts",
          "LibraryEntry[]",
          false
        ],
        [
          "instructions",
          "LibraryEntry[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "select",
          "(...args: any[]) => any"
        ],
        [
          "insert",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:prompts",
          "(...args: any[]) => any"
        ],
        [
          "promptsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:instructions",
          "(...args: any[]) => any"
        ],
        [
          "instructionsChange",
          "(...args: any[]) => any"
        ],
        [
          "copyError",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsContent": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsSearch": {
      "props": [
        [
          "placeholder",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "InstructionsList": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsEmpty": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsGroup": {
      "props": [
        [
          "heading",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsSeparator": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsItem": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "disablePreview",
          "boolean",
          false
        ],
        [
          "prompt",
          "LibraryEntry",
          false
        ],
        [
          "instruction",
          "LibraryEntry",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "entry",
          "active"
        ]
      }
    },
    "InstructionsItemTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsItemDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsHoverCard": {
      "props": [
        [
          "prompt",
          "LibraryEntry",
          false
        ],
        [
          "instruction",
          "LibraryEntry",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "InstructionsCreateTrigger": {
      "props": [
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsCreateDialog": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    },
    "InstructionsWidget": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string[]",
          false
        ],
        [
          "value",
          "string[]",
          false
        ],
        [
          "defaultValue",
          "string[]",
          false
        ],
        [
          "prompts",
          "LibraryEntry[]",
          false
        ],
        [
          "instructions",
          "LibraryEntry[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "select",
          "(...args: any[]) => any"
        ],
        [
          "insert",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:prompts",
          "(...args: any[]) => any"
        ],
        [
          "promptsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:instructions",
          "(...args: any[]) => any"
        ],
        [
          "instructionsChange",
          "(...args: any[]) => any"
        ],
        [
          "copyError",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "prompts",
          "instructions",
          "items",
          "activeIds",
          "lastSelectedId",
          "open",
          "setOpen",
          "query",
          "createDialogOpen",
          "setCreateDialogOpen",
          "isActive",
          "toggle",
          "selectPrompt",
          "addCustom",
          "removeCustom",
          "matches",
          "preview",
          "error"
        ]
      }
    }
  },
  "ai-blob-warp": {
    "AiBlobWarpAvatar": {
      "props": [
        [
          "warpProps",
          "(WarpParams & { width?: number; height?: number; className?: string; })",
          false
        ],
        [
          "pulseDurationSec",
          "number",
          false
        ],
        [
          "size",
          "string | number",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "halo-dropzone": {
    "HaloDropzone": {
      "props": [
        [
          "accept",
          "string",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "successResetMs",
          "number",
          false
        ],
        [
          "emptyLabel",
          "string",
          false
        ],
        [
          "successLabel",
          "string",
          false
        ],
        [
          "formatHint",
          "string | null",
          false
        ],
        [
          "showSuccessThumbnails",
          "boolean",
          false
        ],
        [
          "maxBytes",
          "number",
          false
        ]
      ],
      "events": [
        [
          "files",
          "(files: File[]) => any"
        ],
        [
          "reject",
          "(items: { file: File; reason: \\"size\\" | \\"type\\" | \\"multiple\\"; }[]) => any"
        ]
      ],
      "slots": [
        "idleIcon"
      ]
    },
    "DropzoneFileTypeGlyph": {
      "props": [
        [
          "file",
          "File",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "DropzoneUploadFileList": {
      "props": [
        [
          "items",
          "QueuedFile[]",
          true
        ]
      ],
      "events": [
        [
          "remove",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "DropzoneUploadFileRow": {
      "props": [
        [
          "file",
          "File",
          true
        ],
        [
          "progress",
          "number",
          true
        ],
        [
          "complete",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "remove",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "FileTypePlaceholder": {
      "props": [
        [
          "kind",
          "FilePlaceholderKind",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "choice-poll": {
    "ChoicePoll": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "ChoicePollRoot": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "ChoicePollHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollOptions": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "ChoicePollOption": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "selected",
          "percentage"
        ]
      }
    },
    "ChoicePollIndicator": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollLabel": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollPercentage": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChoicePollFooter": {
      "props": [
        [
          "totalVotes",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    }
  },
  "feature-poll": {
    "FeaturePoll": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "FeaturePollRoot": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "FeaturePollHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollOptions": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "FeaturePollOption": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "selected",
          "percentage"
        ]
      }
    },
    "FeaturePollIndicator": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollLabel": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollPercentage": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeaturePollFooter": {
      "props": [
        [
          "totalVotes",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    }
  },
  "poll-widget": {
    "PollWidget": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetRoot": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "mode",
          "PollMode",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "showResults",
          "boolean",
          false
        ],
        [
          "hasVoted",
          "boolean",
          false
        ],
        [
          "autoCollapseDelay",
          "number",
          false
        ],
        [
          "successDuration",
          "number",
          false
        ],
        [
          "successTitle",
          "string",
          false
        ],
        [
          "successDescription",
          "string",
          false
        ],
        [
          "modelValue",
          "PollSelection",
          false
        ],
        [
          "value",
          "PollSelection",
          false
        ],
        [
          "defaultValue",
          "PollSelection",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "votes",
          "Record<string, number>",
          false
        ],
        [
          "question",
          "string",
          false
        ],
        [
          "options",
          "PollOption[]",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "vote",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetTrigger": {
      "props": [
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetContent": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetQuestion": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetOptions": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetOption": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "selected",
          "percentage"
        ]
      }
    },
    "PollWidgetIndicator": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PollWidgetLabel": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PollWidgetPercentage": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PollWidgetSubmit": {
      "props": [
        [
          "loadingText",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    },
    "PollWidgetSuccess": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PollWidgetDialog": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "question",
          "description",
          "options",
          "mode",
          "open",
          "setOpen",
          "selected",
          "multiple",
          "votes",
          "hasVoted",
          "totalVotes",
          "disabled",
          "showResults",
          "select",
          "isSelected",
          "getPercentage",
          "canSubmit",
          "submitVote",
          "animationPhase",
          "successTitle",
          "successDescription"
        ]
      }
    }
  },
  "feature-voting": {
    "FeatureVoting": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "modelValue",
          "VoteCounts",
          false
        ],
        [
          "value",
          "VoteCounts",
          false
        ],
        [
          "defaultValue",
          "VoteCounts",
          false
        ],
        [
          "votedItems",
          "Set<string>",
          false
        ],
        [
          "defaultVotedItems",
          "Set<string>",
          false
        ],
        [
          "votedFeatures",
          "Set<string>",
          false
        ],
        [
          "defaultVotedFeatures",
          "Set<string>",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedItems",
          "(...args: any[]) => any"
        ],
        [
          "votedItemsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedFeatures",
          "(...args: any[]) => any"
        ],
        [
          "votedFeaturesChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "FeatureVotingRoot": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "modelValue",
          "VoteCounts",
          false
        ],
        [
          "value",
          "VoteCounts",
          false
        ],
        [
          "defaultValue",
          "VoteCounts",
          false
        ],
        [
          "votedItems",
          "Set<string>",
          false
        ],
        [
          "defaultVotedItems",
          "Set<string>",
          false
        ],
        [
          "votedFeatures",
          "Set<string>",
          false
        ],
        [
          "defaultVotedFeatures",
          "Set<string>",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedItems",
          "(...args: any[]) => any"
        ],
        [
          "votedItemsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedFeatures",
          "(...args: any[]) => any"
        ],
        [
          "votedFeaturesChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "FeatureVotingGroup": {
      "props": [
        [
          "sortBy",
          "\\"votes-asc\\" | \\"votes-desc\\" | \\"none\\"",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "FeatureVotingItem": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "voted",
          "count"
        ]
      }
    },
    "FeatureVotingTrigger": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "voted"
        ]
      }
    },
    "FeatureVotingCount": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeatureVotingTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FeatureVotingDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "vote-tally": {
    "VoteTally": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "modelValue",
          "VoteCounts",
          false
        ],
        [
          "value",
          "VoteCounts",
          false
        ],
        [
          "defaultValue",
          "VoteCounts",
          false
        ],
        [
          "votedItems",
          "Set<string>",
          false
        ],
        [
          "defaultVotedItems",
          "Set<string>",
          false
        ],
        [
          "votedFeatures",
          "Set<string>",
          false
        ],
        [
          "defaultVotedFeatures",
          "Set<string>",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedItems",
          "(...args: any[]) => any"
        ],
        [
          "votedItemsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedFeatures",
          "(...args: any[]) => any"
        ],
        [
          "votedFeaturesChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "VoteTallyRoot": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "modelValue",
          "VoteCounts",
          false
        ],
        [
          "value",
          "VoteCounts",
          false
        ],
        [
          "defaultValue",
          "VoteCounts",
          false
        ],
        [
          "votedItems",
          "Set<string>",
          false
        ],
        [
          "defaultVotedItems",
          "Set<string>",
          false
        ],
        [
          "votedFeatures",
          "Set<string>",
          false
        ],
        [
          "defaultVotedFeatures",
          "Set<string>",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedItems",
          "(...args: any[]) => any"
        ],
        [
          "votedItemsChange",
          "(...args: any[]) => any"
        ],
        [
          "update:votedFeatures",
          "(...args: any[]) => any"
        ],
        [
          "votedFeaturesChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "VoteTallyGroup": {
      "props": [
        [
          "sortBy",
          "\\"votes-asc\\" | \\"votes-desc\\" | \\"none\\"",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "votes",
          "votedItems",
          "votedFeatures",
          "disabled",
          "vote",
          "unvote",
          "toggleVote",
          "hasVoted",
          "getVoteCount"
        ]
      }
    },
    "VoteTallyItem": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "voted",
          "count"
        ]
      }
    },
    "VoteTallyTrigger": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "voted"
        ]
      }
    },
    "VoteTallyCount": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "VoteTallyTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "VoteTallyDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "agent-suggest-card-stack": {
    "AgentSuggestCardStack": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "cardFill",
          "string",
          false
        ],
        [
          "cardStroke",
          "string",
          false
        ],
        [
          "borderColor",
          "string",
          false
        ],
        [
          "textColor",
          "string",
          false
        ],
        [
          "mutedTextColor",
          "string",
          false
        ],
        [
          "badgeColor",
          "string",
          false
        ],
        [
          "badgeTextColor",
          "string",
          false
        ],
        [
          "botBadgeColor",
          "string",
          false
        ],
        [
          "botBadgeTextColor",
          "string",
          false
        ],
        [
          "botBadgeStrokeColor",
          "string",
          false
        ],
        [
          "eyeIconColor",
          "string",
          false
        ],
        [
          "progressBarBackground",
          "string",
          false
        ],
        [
          "progressBarStrokeColor",
          "string",
          false
        ],
        [
          "mixedProgressSeparatorColor",
          "string",
          false
        ],
        [
          "successColor",
          "string",
          false
        ],
        [
          "errorColor",
          "string",
          false
        ],
        [
          "commitButtonFill",
          "string",
          false
        ],
        [
          "commitButtonStroke",
          "string",
          false
        ],
        [
          "commitButtonTextColor",
          "string",
          false
        ],
        [
          "headerTitle",
          "string",
          false
        ],
        [
          "headerBadge",
          "string",
          false
        ],
        [
          "suggestions",
          "SuggestionItem[]",
          false
        ],
        [
          "commitButtonText",
          "string",
          false
        ],
        [
          "logoIcon",
          "VNodeChild",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "logoIcon"
      ]
    },
    "AgentSuggestDefs": {
      "props": [
        [
          "backShadowId",
          "string",
          true
        ],
        [
          "frontShadowId",
          "string",
          true
        ],
        [
          "firstProgressClipId",
          "string",
          true
        ],
        [
          "secondProgressClipId",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "AgentSuggestCardFrame": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "y",
          "number",
          true
        ],
        [
          "width",
          "number",
          true
        ],
        [
          "height",
          "number",
          true
        ],
        [
          "fill",
          "string",
          true
        ],
        [
          "stroke",
          "string",
          true
        ],
        [
          "radius",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AgentSuggestBotBadge": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "y",
          "number",
          true
        ],
        [
          "strokeColor",
          "string",
          true
        ],
        [
          "textColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "AgentSuggestCommitButton": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "fill",
          "string",
          true
        ],
        [
          "stroke",
          "string",
          true
        ],
        [
          "textColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "VercelLogo": {
      "props": [
        [
          "color",
          "string",
          false
        ],
        [
          "size",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "EyeIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ],
        [
          "size",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "speech-bubble": {
    "SpeechBubble": {
      "props": [
        [
          "showCursor",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SpeechBubbleRoot": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SpeechBubbleBody": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SpeechBubbleText": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SpeechBubbleCursor": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "sortable-list": {
    "SortableList": {
      "props": [
        [
          "items",
          "SortItem[]",
          false
        ],
        [
          "modelValue",
          "SortItem[]",
          false
        ],
        [
          "defaultItems",
          "SortItem[]",
          false
        ],
        [
          "setItems",
          "((items: SortItem[]) => void)",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: SortItem[]) => any"
        ],
        [
          "completeItem",
          "(id: number) => any"
        ],
        [
          "removeItem",
          "(id: number) => any"
        ],
        [
          "update:items",
          "(v: SortItem[]) => any"
        ],
        [
          "reorder",
          "(v: SortItem[]) => any"
        ]
      ],
      "slots": [
        "default",
        "extra"
      ],
      "slotProps": {
        "default": [
          "item",
          "order",
          "onCompleteItem",
          "onRemoveItem",
          "move"
        ],
        "extra": [
          "item"
        ]
      }
    },
    "SortableListItem": {
      "props": [
        [
          "item",
          "SortItem",
          true
        ],
        [
          "order",
          "number",
          true
        ],
        [
          "isExpanded",
          "boolean",
          false
        ],
        [
          "handleDrag",
          "(() => void)",
          false
        ]
      ],
      "events": [
        [
          "completeItem",
          "(id: number) => any"
        ],
        [
          "removeItem",
          "(id: number) => any"
        ]
      ],
      "slots": [
        "extra"
      ],
      "slotProps": {
        "extra": [
          "item"
        ]
      }
    }
  },
  "code-block": {
    "CodeBlock": {
      "props": [
        [
          "tabs",
          "CodeTab[]",
          false
        ],
        [
          "code",
          "string",
          false
        ],
        [
          "language",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "terminal-animation": {
    "TerminalAnimationRoot": {
      "props": [
        [
          "tabs",
          "TabContent[]",
          false
        ],
        [
          "alwaysDark",
          "boolean",
          false
        ],
        [
          "hideCursorOnComplete",
          "boolean",
          false
        ],
        [
          "modelValue",
          "number",
          false
        ],
        [
          "activeTab",
          "number",
          false
        ],
        [
          "defaultActiveTab",
          "number",
          false
        ],
        [
          "backgroundImage",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "activeTabChange",
          "(...args: any[]) => any"
        ],
        [
          "update:activeTab",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeTab",
          "setActiveTab",
          "commandTyped",
          "isTypingCommand",
          "showCursor",
          "visibleLines",
          "currentTab",
          "tabs",
          "complete",
          "id",
          "replay",
          "alwaysAnimate"
        ]
      }
    },
    "TerminalAnimationBackgroundGradient": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TerminalAnimationContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TerminalAnimationWindow": {
      "props": [
        [
          "minHeight",
          "string",
          false
        ],
        [
          "animateOnVisible",
          "boolean",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeTab",
          "setActiveTab",
          "commandTyped",
          "isTypingCommand",
          "showCursor",
          "visibleLines",
          "currentTab",
          "tabs",
          "complete",
          "id",
          "replay",
          "alwaysAnimate"
        ]
      }
    },
    "TerminalAnimationContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TerminalAnimationBlinkingCursor": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TerminalAnimationCommandBar": {
      "props": [],
      "events": [],
      "slots": [
        "cursor"
      ]
    },
    "TerminalAnimationOutputLine": {
      "props": [
        [
          "line",
          "TerminalLine",
          true
        ],
        [
          "visible",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TerminalAnimationOutput": {
      "props": [],
      "events": [],
      "slots": [
        "renderLine"
      ],
      "slotProps": {
        "renderLine": [
          "line",
          "index",
          "visible"
        ]
      }
    },
    "TerminalAnimationTrailingPrompt": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeTab",
          "setActiveTab",
          "commandTyped",
          "isTypingCommand",
          "showCursor",
          "visibleLines",
          "currentTab",
          "tabs",
          "complete",
          "id",
          "replay",
          "alwaysAnimate"
        ]
      }
    },
    "TerminalAnimationTabList": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeTab",
          "setActiveTab",
          "commandTyped",
          "isTypingCommand",
          "showCursor",
          "visibleLines",
          "currentTab",
          "tabs",
          "complete",
          "id",
          "replay",
          "alwaysAnimate"
        ]
      }
    },
    "TerminalAnimationTabTrigger": {
      "props": [
        [
          "index",
          "number",
          true
        ],
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TerminalAnimation": {
      "props": [
        [
          "tabs",
          "TabContent[]",
          false
        ],
        [
          "alwaysDark",
          "boolean",
          false
        ],
        [
          "hideCursorOnComplete",
          "boolean",
          false
        ],
        [
          "modelValue",
          "number",
          false
        ],
        [
          "activeTab",
          "number",
          false
        ],
        [
          "defaultActiveTab",
          "number",
          false
        ],
        [
          "backgroundImage",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "activeTabChange",
          "(...args: any[]) => any"
        ],
        [
          "update:activeTab",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeTab",
          "setActiveTab",
          "commandTyped",
          "isTypingCommand",
          "showCursor",
          "visibleLines",
          "currentTab",
          "tabs",
          "complete",
          "id",
          "replay",
          "alwaysAnimate"
        ]
      }
    }
  },
  "file-icons": {
    "FileIcons": {
      "props": [
        [
          "language",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "analytics-chart": {
    "AnalyticsLineChart": {
      "props": [
        [
          "data",
          "AnalyticsDataPoint[]",
          false
        ],
        [
          "gradientStops",
          "AnalyticsGradientStop[]",
          false
        ],
        [
          "dotColors",
          "string[]",
          false
        ],
        [
          "gridLines",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "pinnedIndices",
          "number[]",
          false
        ],
        [
          "valueLabel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "select",
          "(index: number) => any"
        ],
        [
          "hover",
          "(index: number | null) => any"
        ]
      ],
      "slots": [
        "tooltip",
        "empty"
      ],
      "slotProps": {
        "tooltip": [
          "point",
          "show",
          "index"
        ]
      }
    },
    "AnalyticsTooltip": {
      "props": [
        [
          "point",
          "AnalyticsTooltipPoint",
          true
        ],
        [
          "color",
          "string",
          true
        ],
        [
          "px",
          "number",
          true
        ],
        [
          "py",
          "number",
          true
        ],
        [
          "side",
          "\\"top\\" | \\"bottom\\"",
          true
        ],
        [
          "valueLabel",
          "string",
          true
        ],
        [
          "show",
          "boolean",
          true
        ],
        [
          "isHovered",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "kanban-board": {
    "KanbanBoard": {
      "props": [
        [
          "columns",
          "ColumnData[]",
          false
        ],
        [
          "modelValue",
          "ColumnData[]",
          false
        ],
        [
          "defaultColumns",
          "ColumnData[]",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "drop",
          "(id: string, from: ColumnStatus, to: ColumnStatus, index: number) => any"
        ],
        [
          "update:modelValue",
          "(v: ColumnData[]) => any"
        ],
        [
          "update:columns",
          "(v: ColumnData[]) => any"
        ]
      ],
      "slots": [
        "card",
        "header"
      ],
      "slotProps": {
        "card": [
          "card",
          "column",
          "index"
        ],
        "header": [
          "column"
        ]
      }
    },
    "Column": {
      "props": [
        [
          "column",
          "ColumnData",
          true
        ],
        [
          "dragState",
          "DragState",
          false
        ],
        [
          "setDragState",
          "((s: DragState) => void)",
          false
        ],
        [
          "target",
          "ColumnStatus",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "drop",
          "(id: string, from: ColumnStatus, to: ColumnStatus, index?: number | undefined, keyboard?: boolean | undefined) => any"
        ],
        [
          "update:dragState",
          "(v: DragState) => any"
        ],
        [
          "over",
          "(v: ColumnStatus | undefined) => any"
        ]
      ],
      "slots": [
        "header",
        "card"
      ],
      "slotProps": {
        "header": [
          "column"
        ],
        "card": [
          "card",
          "column",
          "index"
        ]
      }
    }
  },
  "timer": {
    "Timer": {
      "props": [
        [
          "loading",
          "boolean",
          false
        ],
        [
          "resetOnLoadingChange",
          "boolean",
          false
        ],
        [
          "format",
          "TimerFormat",
          false
        ],
        [
          "variant",
          "\\"default\\" | \\"ghost\\" | \\"outline\\" | \\"destructive\\"",
          false
        ],
        [
          "size",
          "\\"md\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [
        [
          "tick",
          "(seconds: number, milliseconds: number) => any"
        ]
      ],
      "slots": [
        "default",
        "icon"
      ],
      "slotProps": {
        "default": [
          "elapsedTime",
          "milliseconds",
          "formattedTime",
          "isRunning",
          "reset",
          "start",
          "stop"
        ]
      }
    },
    "TimerRoot": {
      "props": [
        [
          "loading",
          "boolean",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "variant",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TimerDisplay": {
      "props": [
        [
          "time",
          "string",
          true
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "size",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TimerIcon": {
      "props": [
        [
          "loading",
          "boolean",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "icon",
          "Component",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "collab-avatar": {
    "CollabAvatar": {
      "props": [
        [
          "name",
          "string",
          true
        ],
        [
          "color",
          "string",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "collab-toolbar": {
    "CollabToolbar": {
      "props": [
        [
          "groups",
          "ToolbarGroup[]",
          true
        ],
        [
          "avatars",
          "Collaborator[]",
          false
        ],
        [
          "modelValue",
          "IconKey",
          false
        ]
      ],
      "events": [
        [
          "select",
          "(key: IconKey) => any"
        ],
        [
          "update:modelValue",
          "(key: IconKey) => any"
        ]
      ],
      "slots": [
        "avatar",
        "default"
      ],
      "slotProps": {
        "avatar": [
          "person"
        ]
      }
    },
    "CollabToolbarIcon": {
      "props": [
        [
          "icon",
          "IconKey",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "color-picker": {
    "ColorPicker": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "color",
          "string",
          false
        ],
        [
          "defaultColor",
          "string",
          false
        ],
        [
          "format",
          "\\"hsl\\" | \\"hex\\"",
          false
        ],
        [
          "presets",
          "string[]",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(color: string) => any"
        ],
        [
          "update:modelValue",
          "(color: string) => any"
        ],
        [
          "update:color",
          "(color: string) => any"
        ]
      ],
      "slots": [
        "trigger",
        "default"
      ],
      "slotProps": {
        "trigger": [
          "color",
          "hex"
        ],
        "default": [
          "color",
          "hex"
        ]
      }
    }
  },
  "halo-input": {
    "HaloInput": {
      "props": [
        [
          "invalid",
          "boolean",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string | number",
          false
        ],
        [
          "value",
          "string | number",
          false
        ],
        [
          "defaultValue",
          "string | number",
          false
        ],
        [
          "shellClassName",
          "string",
          false
        ],
        [
          "innerRowClassName",
          "string",
          false
        ],
        [
          "innerClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "leading",
        "leadingSlot",
        "trailing",
        "trailingSlot"
      ]
    },
    "HaloTextarea": {
      "props": [
        [
          "invalid",
          "boolean",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string | number",
          false
        ],
        [
          "value",
          "string | number",
          false
        ],
        [
          "defaultValue",
          "string | number",
          false
        ],
        [
          "shellClassName",
          "string",
          false
        ],
        [
          "innerRowClassName",
          "string",
          false
        ],
        [
          "innerClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "leading",
        "leadingSlot",
        "trailing",
        "trailingSlot"
      ]
    }
  },
  "halo-field": {
    "HaloField": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloFieldLabel": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloFieldTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloFieldContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloFieldDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloFieldError": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "halo-select": {
    "HaloSelect": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "name",
          "string",
          false
        ],
        [
          "required",
          "boolean",
          false
        ],
        [
          "items",
          "{ value: string; label: string; disabled?: boolean; }[]",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "isLoading",
          "boolean",
          false
        ],
        [
          "showSelectionFlash",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: string) => any"
        ],
        [
          "update:value",
          "(v: string) => any"
        ],
        [
          "openChange",
          "(open: boolean) => any"
        ],
        [
          "valueChange",
          "(v: string) => any"
        ]
      ],
      "slots": [
        "default",
        "item"
      ],
      "slotProps": {
        "default": [
          "value"
        ],
        "item": [
          "item"
        ]
      }
    },
    "HaloSelectTrigger": {
      "props": [
        [
          "size",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "trailing"
      ]
    },
    "HaloSelectValue": {
      "props": [
        [
          "placeholder",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "HaloSelectContent": {
      "props": [
        [
          "alignItemWithTrigger",
          "boolean",
          false
        ],
        [
          "side",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "sideOffset",
          "number",
          false
        ],
        [
          "align",
          "\\"end\\" | \\"start\\" | \\"center\\"",
          false
        ],
        [
          "alignOffset",
          "number",
          false
        ],
        [
          "position",
          "\\"popper\\" | \\"item-aligned\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "HaloSelectItem": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "index",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloSelectLabel": {
      "props": [
        [
          "for",
          "string",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloSelectGroup": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloSelectSeparator": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloSelectScrollUpButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloSelectScrollDownButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "halo-switch": {
    "HaloSwitch": {
      "props": [
        [
          "modelValue",
          "boolean",
          false
        ],
        [
          "checked",
          "boolean",
          false
        ],
        [
          "defaultChecked",
          "boolean",
          false
        ],
        [
          "size",
          "\\"default\\" | \\"sm\\"",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "required",
          "boolean",
          false
        ],
        [
          "name",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: boolean) => any"
        ],
        [
          "update:checked",
          "(v: boolean) => any"
        ],
        [
          "checkedChange",
          "(v: boolean) => any"
        ]
      ],
      "slots": []
    }
  },
  "halo-segmented": {
    "HaloSegmented": {
      "props": [
        [
          "items",
          "{ value: string; label: string; disabled?: boolean; icon?: Component; }[]",
          true
        ],
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: string) => any"
        ],
        [
          "update:value",
          "(v: string) => any"
        ],
        [
          "valueChange",
          "(v: string) => any"
        ]
      ],
      "slots": [
        "item"
      ],
      "slotProps": {
        "item": [
          "item",
          "active"
        ]
      }
    }
  },
  "halo-toggle-group": {
    "HaloToggleGroup": {
      "props": [
        [
          "items",
          "{ value: string; label: string; icon?: Component; disabled?: boolean; }[]",
          true
        ],
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: string) => any"
        ],
        [
          "update:value",
          "(v: string) => any"
        ],
        [
          "valueChange",
          "(v: string) => any"
        ]
      ],
      "slots": [
        "item"
      ],
      "slotProps": {
        "item": [
          "item",
          "active"
        ]
      }
    }
  },
  "border-beam-input": {
    "BorderBeamInput": {
      "props": [
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "pill",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string | number",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "prefix",
        "suffix"
      ]
    },
    "BorderBeamInputGroup": {
      "props": [
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "pill",
          "boolean",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "BorderBeamInputGroupAddon": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamInputGroupButton": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamInputGroupInput": {
      "props": [
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "pill",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string | number",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "prefix",
        "suffix"
      ]
    },
    "BorderBeamInputGroupText": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamInputGroupTextarea": {
      "props": [
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "pill",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string | number",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "prefix",
        "suffix"
      ]
    }
  },
  "halo-badge": {
    "HaloBadge": {
      "props": [
        [
          "role",
          "string",
          false
        ],
        [
          "variant",
          "\\"default\\" | \\"ghost\\" | \\"outline\\" | \\"destructive\\" | \\"success\\" | \\"secondary\\" | \\"link\\"",
          false
        ],
        [
          "live",
          "boolean",
          false
        ],
        [
          "layout",
          "boolean",
          false
        ],
        [
          "tabularNums",
          "boolean",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "interactive",
          "boolean",
          false
        ],
        [
          "pressScale",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "halo-progress": {
    "HaloProgress": {
      "props": [
        [
          "value",
          "number | null",
          false
        ],
        [
          "min",
          "number",
          false
        ],
        [
          "max",
          "number",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "showValue",
          "boolean",
          false
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "trackClassName",
          "string",
          false
        ],
        [
          "indicatorClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "label"
      ]
    }
  },
  "halo-toast": {
    "PolishedToaster": {
      "props": [
        [
          "duration",
          "number",
          false
        ],
        [
          "position",
          "\\"bottom-right\\" | \\"bottom-left\\" | \\"bottom-center\\" | \\"top-right\\" | \\"top-left\\" | \\"top-center\\"",
          false
        ],
        [
          "gap",
          "number",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "visibleToasts",
          "number",
          false
        ],
        [
          "theme",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PolishedToastSurface": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "politeness",
          "\\"status\\" | \\"alert\\"",
          false
        ],
        [
          "rimVariant",
          "RimVariant",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "slideFrom",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "messageKey",
          "string",
          false
        ],
        [
          "toastId",
          "string | number",
          false
        ]
      ],
      "events": [
        [
          "dismiss",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "icon",
        "default"
      ]
    },
    "HaloToast": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "politeness",
          "\\"status\\" | \\"alert\\"",
          false
        ],
        [
          "rimVariant",
          "RimVariant",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "slideFrom",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "messageKey",
          "string",
          false
        ],
        [
          "toastId",
          "string | number",
          false
        ]
      ],
      "events": [
        [
          "dismiss",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "icon",
        "default"
      ]
    }
  },
  "halo-notification": {
    "HaloPolishedNotification": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "politeness",
          "\\"status\\" | \\"alert\\"",
          false
        ],
        [
          "rimVariant",
          "RimVariant",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "slideFrom",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "messageKey",
          "string",
          false
        ],
        [
          "toastId",
          "string | number",
          false
        ]
      ],
      "events": [
        [
          "dismiss",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "icon",
        "default"
      ]
    },
    "HaloPolishedToastSurface": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "politeness",
          "\\"status\\" | \\"alert\\"",
          false
        ],
        [
          "rimVariant",
          "RimVariant",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "slideFrom",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "messageKey",
          "string",
          false
        ],
        [
          "toastId",
          "string | number",
          false
        ]
      ],
      "events": [
        [
          "dismiss",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "icon",
        "default"
      ]
    },
    "HaloNotification": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "politeness",
          "\\"status\\" | \\"alert\\"",
          false
        ],
        [
          "rimVariant",
          "RimVariant",
          false
        ],
        [
          "closeButton",
          "boolean",
          false
        ],
        [
          "slideFrom",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "messageKey",
          "string",
          false
        ],
        [
          "toastId",
          "string | number",
          false
        ]
      ],
      "events": [
        [
          "dismiss",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "icon",
        "default"
      ]
    }
  },
  "dynamic-island": {
    "DynamicIsland": {
      "props": [
        [
          "id",
          "string",
          false
        ],
        [
          "size",
          "SizePresets",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "size",
          "setSize",
          "previousSize"
        ]
      }
    },
    "DynamicIslandProvider": {
      "props": [
        [
          "initialSize",
          "SizePresets",
          false
        ],
        [
          "modelValue",
          "SizePresets",
          false
        ],
        [
          "initialAnimation",
          "IslandStep[]",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(...args: any[]) => any"
        ],
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "animationEnd",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "state",
          "presets",
          "setSize",
          "scheduleAnimation",
          "cancel"
        ]
      }
    },
    "DynamicTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DynamicDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DynamicDiv": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DynamicContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "direction-aware-tabs": {
    "DirectionAwareTabs": {
      "props": [
        [
          "tabs",
          "{ id: Id; label: string; content?: string; disabled?: boolean; }[]",
          true
        ],
        [
          "rounded",
          "string",
          false
        ],
        [
          "roundedInner",
          "string",
          false
        ],
        [
          "modelValue",
          "Id",
          false
        ],
        [
          "defaultValue",
          "Id",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(id: Id) => any"
        ],
        [
          "update:modelValue",
          "(id: Id) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tab"
        ]
      }
    }
  },
  "halo-tabs": {
    "HaloTabs": {
      "props": [
        [
          "defaultValue",
          "T",
          false
        ],
        [
          "orientation",
          "DataOrientation",
          false
        ],
        [
          "dir",
          "Direction",
          false
        ],
        [
          "activationMode",
          "\\"automatic\\" | \\"manual\\"",
          false
        ],
        [
          "modelValue",
          "T",
          false
        ],
        [
          "unmountOnHide",
          "boolean",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component<any, any, any, ComputedOptions, MethodOptions, {}, any> | AsTag",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(payload: T) => any"
        ]
      ],
      "slots": []
    },
    "HaloTabsList": {
      "props": [
        [
          "variant",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "HaloTabsIndicator": {
      "props": [
        [
          "variant",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "HaloTabsTrigger": {
      "props": [
        [
          "value",
          "string | number",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "HaloTabsContent": {
      "props": [
        [
          "value",
          "string | number",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "gradient-button-group": {
    "GradientButtonGroup": {
      "props": [
        [
          "items",
          "GradientNavigationItem[]",
          false
        ],
        [
          "modelValue",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "theme",
          "\\"dark\\" | \\"light\\" | \\"auto\\"",
          false
        ],
        [
          "showThemeToggle",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(id: string) => any"
        ],
        [
          "update:modelValue",
          "(id: string) => any"
        ],
        [
          "themeChange",
          "(theme: \\"dark\\" | \\"light\\") => any"
        ],
        [
          "update:theme",
          "(theme: \\"dark\\" | \\"light\\") => any"
        ]
      ],
      "slots": []
    }
  },
  "dock": {
    "Dock": {
      "props": [
        [
          "size",
          "number",
          false
        ],
        [
          "magnification",
          "number",
          false
        ],
        [
          "distance",
          "number",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "DockCard": {
      "props": [
        [
          "id",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "open"
        ]
      }
    },
    "DockCardInner": {
      "props": [
        [
          "id",
          "string",
          true
        ],
        [
          "src",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DockDivider": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "popover": {
    "PopoverRoot": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "note",
          "open"
        ]
      }
    },
    "PopoverTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "title",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PopoverNoteForm": {
      "props": [],
      "events": [
        [
          "submit",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "note"
        ]
      }
    },
    "PopoverLabel": {
      "props": [
        [
          "htmlFor",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverTextarea": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "PopoverHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverBody": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverCloseButton": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverSubmitButton": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverButton": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "popover-form": {
    "PopoverForm": {
      "props": [
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "boolean",
          false
        ],
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "setOpen",
          "((value: boolean) => void)",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "showSuccess",
          "boolean",
          false
        ],
        [
          "width",
          "string",
          false
        ],
        [
          "height",
          "string",
          false
        ],
        [
          "showCloseButton",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: boolean) => any"
        ],
        [
          "update:open",
          "(v: boolean) => any"
        ],
        [
          "openChange",
          "(v: boolean) => any"
        ]
      ],
      "slots": [
        "trigger",
        "successChild",
        "success",
        "openChild",
        "default"
      ],
      "slotProps": {
        "successChild": [
          "close"
        ],
        "success": [
          "close"
        ],
        "openChild": [
          "close"
        ],
        "default": [
          "close"
        ]
      }
    },
    "PopoverFormButton": {
      "props": [
        [
          "text",
          "string",
          false
        ],
        [
          "loading",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "PopoverFormSuccess": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PopoverFormSeparator": {
      "props": [
        [
          "height",
          "number",
          false
        ],
        [
          "width",
          "string | number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PopoverFormCutOutLeftIcon": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PopoverFormCutOutRightIcon": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PopoverFormCutOutTopIcon": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "floating-panel": {
    "FloatingPanelRoot": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "note",
          "open"
        ]
      }
    },
    "FloatingPanelTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "title",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FloatingPanelForm": {
      "props": [],
      "events": [
        [
          "submit",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "note"
        ]
      }
    },
    "FloatingPanelLabel": {
      "props": [
        [
          "htmlFor",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelTextarea": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "FloatingPanelHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelBody": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelCloseButton": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelSubmitButton": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelButton": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FloatingPanelTitle": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "family-drawer": {
    "FamilyDrawerRoot": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "defaultView",
          "string",
          false
        ],
        [
          "view",
          "string",
          false
        ],
        [
          "views",
          "ViewsRegistry",
          false
        ]
      ],
      "events": [
        [
          "update:open",
          "(...args: any[]) => any"
        ],
        [
          "openChange",
          "(...args: any[]) => any"
        ],
        [
          "update:view",
          "(...args: any[]) => any"
        ],
        [
          "viewChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ]
      }
    },
    "FamilyDrawerTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FamilyDrawerPortal": {
      "props": [
        [
          "to",
          "string | HTMLElement",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "defer",
          "boolean",
          false
        ],
        [
          "forceMount",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FamilyDrawerContent": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ]
      }
    },
    "FamilyDrawerAnimatedWrapper": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ]
      }
    },
    "FamilyDrawerAnimatedContent": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ]
      }
    },
    "FamilyDrawerClose": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FamilyDrawerHeader": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "icon",
          "Component",
          false
        ]
      ],
      "events": [],
      "slots": [
        "icon",
        "default"
      ]
    },
    "FamilyDrawerButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FamilyDrawerSecondaryButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FamilyDrawerViewContent": {
      "props": [
        [
          "views",
          "ViewsRegistry",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "[view]"
      ],
      "slotProps": {
        "default": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ],
        "[view]": [
          "isOpen",
          "view",
          "setView",
          "setOpen",
          "opacityDuration",
          "views",
          "bounds"
        ]
      }
    }
  },
  "side-panel": {
    "SidePanel": {
      "props": [
        [
          "panelOpen",
          "boolean",
          false
        ],
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "handlePanelOpen",
          "(() => void)",
          false
        ],
        [
          "videoUrl",
          "string",
          false
        ]
      ],
      "events": [
        [
          "openChange",
          "(v: boolean) => any"
        ],
        [
          "update:panelOpen",
          "(v: boolean) => any"
        ]
      ],
      "slots": [
        "renderButton",
        "default"
      ],
      "slotProps": {
        "renderButton": [
          "toggle",
          "open",
          "panelId"
        ],
        "default": [
          "toggle",
          "open"
        ]
      }
    },
    "ResizablePanel": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "morph-surface": {
    "MorphSurface": {
      "props": [
        [
          "collapsedWidth",
          "number | \\"auto\\"",
          false
        ],
        [
          "collapsedHeight",
          "number",
          false
        ],
        [
          "expandedWidth",
          "number",
          false
        ],
        [
          "expandedHeight",
          "number",
          false
        ],
        [
          "animationSpeed",
          "number",
          false
        ],
        [
          "springConfig",
          "{ type: \\"spring\\"; stiffness: number; damping: number; mass?: number; delay?: number; }",
          false
        ],
        [
          "triggerLabel",
          "string",
          false
        ],
        [
          "triggerIcon",
          "Component",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "submitLabel",
          "string",
          false
        ],
        [
          "isOpen",
          "boolean",
          false
        ],
        [
          "modelValue",
          "boolean",
          false
        ],
        [
          "triggerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "submit",
          "((data: FormData) => void | Promise<void>)"
        ],
        [
          "close",
          "() => any"
        ],
        [
          "error",
          "(error: unknown) => any"
        ],
        [
          "update:modelValue",
          "(v: boolean) => any"
        ],
        [
          "openChange",
          "(v: boolean) => any"
        ],
        [
          "open",
          "() => any"
        ],
        [
          "success",
          "() => any"
        ],
        [
          "update:isOpen",
          "(v: boolean) => any"
        ]
      ],
      "slots": [
        "indicator",
        "trigger",
        "success",
        "content"
      ],
      "slotProps": {
        "indicator": [
          "success",
          "isOpen"
        ],
        "trigger": [
          "isOpen",
          "onClick",
          "open"
        ],
        "content": [
          "isOpen",
          "onClose",
          "onSubmit",
          "pending"
        ]
      }
    }
  },
  "expandable-screen": {
    "ExpandableScreen": {
      "props": [
        [
          "animationDuration",
          "number",
          false
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "triggerRadius",
          "string",
          false
        ],
        [
          "contentRadius",
          "string",
          false
        ],
        [
          "lockScroll",
          "boolean",
          false
        ],
        [
          "layoutId",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:expanded",
          "(...args: any[]) => any"
        ],
        [
          "expandChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isExpanded",
          "expand",
          "collapse",
          "layoutId",
          "triggerRadius",
          "contentRadius",
          "animationDuration",
          "origin",
          "lockScroll"
        ]
      }
    },
    "ExpandableScreenTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ExpandableScreenContent": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "showCloseButton",
          "boolean",
          false
        ],
        [
          "closeButtonClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isExpanded",
          "expand",
          "collapse",
          "layoutId",
          "triggerRadius",
          "contentRadius",
          "animationDuration",
          "origin",
          "lockScroll"
        ]
      }
    },
    "ExpandableScreenBackground": {
      "props": [
        [
          "trigger",
          "string",
          false
        ],
        [
          "content",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "content",
        "trigger"
      ]
    }
  },
  "onboarding": {
    "Onboarding": {
      "props": [
        [
          "totalSteps",
          "number",
          true
        ],
        [
          "defaultValue",
          "number",
          false
        ],
        [
          "defaultStepValue",
          "number",
          false
        ],
        [
          "maxStepValue",
          "number",
          false
        ],
        [
          "modelValue",
          "number",
          false
        ],
        [
          "value",
          "number",
          false
        ],
        [
          "stepValue",
          "number",
          false
        ],
        [
          "canGoNext",
          "((step: number, n: number) => boolean)",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ],
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "update:stepValue",
          "(...args: any[]) => any"
        ],
        [
          "stepValueChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "currentStep",
          "totalSteps",
          "stepValue",
          "maxStepValue",
          "canGoNext",
          "canGoBack",
          "setStep",
          "setStepValue",
          "handleNext",
          "handleBack",
          "handleComplete"
        ]
      }
    },
    "OnboardingStep": {
      "props": [
        [
          "step",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "currentStep",
          "totalSteps",
          "stepValue",
          "maxStepValue",
          "canGoNext",
          "canGoBack",
          "setStep",
          "setStepValue",
          "handleNext",
          "handleBack",
          "handleComplete"
        ]
      }
    },
    "OnboardingStepIndicator": {
      "props": [
        [
          "variant",
          "string",
          false
        ],
        [
          "dotClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OnboardingHeader": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OnboardingNavigation": {
      "props": [
        [
          "canGoNext",
          "boolean",
          false
        ],
        [
          "backLabel",
          "string",
          false
        ],
        [
          "nextLabel",
          "string",
          false
        ],
        [
          "completeLabel",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "currentStep",
          "totalSteps",
          "stepValue",
          "maxStepValue",
          "canGoNext",
          "canGoBack",
          "setStep",
          "setStepValue",
          "handleNext",
          "handleBack",
          "handleComplete"
        ]
      }
    },
    "StepIndicator": {
      "props": [
        [
          "totalSteps",
          "number",
          true
        ],
        [
          "currentStep",
          "number",
          true
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "dotClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ChoiceGroup": {
      "props": [
        [
          "name",
          "string",
          true
        ],
        [
          "modelValue",
          "string | null",
          false
        ],
        [
          "value",
          "string | null",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "orientation",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "ChoiceGroupItem": {
      "props": [
        [
          "value",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "selected"
        ]
      }
    },
    "OnboardingFeatureCarousel": {
      "props": [
        [
          "modelValue",
          "number",
          false
        ],
        [
          "value",
          "number",
          false
        ],
        [
          "defaultValue",
          "number",
          false
        ],
        [
          "totalItems",
          "number",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "active"
        ]
      }
    },
    "OnboardingFeatureCarouselItem": {
      "props": [
        [
          "index",
          "number",
          true
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isActive"
        ]
      }
    },
    "TipsList": {
      "props": [
        [
          "title",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TipsListItem": {
      "props": [
        [
          "number",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "intro-disclosure": {
    "IntroDisclosure": {
      "props": [
        [
          "steps",
          "IntroStep[]",
          true
        ],
        [
          "featureId",
          "string",
          true
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "modelValue",
          "boolean",
          false
        ],
        [
          "setOpen",
          "((open: boolean) => void)",
          false
        ],
        [
          "showProgressBar",
          "boolean",
          false
        ],
        [
          "forceVariant",
          "\\"desktop\\" | \\"mobile\\"",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: boolean) => any"
        ],
        [
          "update:open",
          "(v: boolean) => any"
        ],
        [
          "complete",
          "() => any"
        ],
        [
          "skip",
          "() => any"
        ],
        [
          "stepChange",
          "(n: number) => any"
        ]
      ],
      "slots": [
        "preview"
      ],
      "slotProps": {
        "preview": [
          "step",
          "index"
        ]
      }
    }
  },
  "wizard-expandable": {
    "WizardExpandable": {
      "props": [
        [
          "steps",
          "WizardStep[]",
          true
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "backLabel",
          "string",
          false
        ],
        [
          "nextLabel",
          "string",
          false
        ],
        [
          "completeLabel",
          "string",
          false
        ],
        [
          "canGoNext",
          "boolean",
          false
        ],
        [
          "activeStep",
          "string | null",
          false
        ],
        [
          "skipValidationForBackward",
          "boolean",
          false
        ],
        [
          "showNavigation",
          "boolean",
          false
        ],
        [
          "badgeText",
          "string",
          false
        ],
        [
          "canNavigateToStep",
          "((ctx: WizardNavigateContext) => boolean)",
          false
        ]
      ],
      "events": [
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "update:expanded",
          "(...args: any[]) => any"
        ],
        [
          "expandedChange",
          "(...args: any[]) => any"
        ],
        [
          "update:activeStep",
          "(...args: any[]) => any"
        ],
        [
          "activeStepChange",
          "(...args: any[]) => any"
        ],
        [
          "navigateBlocked",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default",
        "navigation",
        "[step.id]"
      ],
      "slotProps": {
        "default": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ],
        "navigation": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete"
        ],
        "[step.id]": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ]
      }
    }
  },
  "toolbar-expandable": {
    "ToolbarExpandable": {
      "props": [
        [
          "steps",
          "WizardStep[]",
          true
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "backLabel",
          "string",
          false
        ],
        [
          "nextLabel",
          "string",
          false
        ],
        [
          "completeLabel",
          "string",
          false
        ],
        [
          "canGoNext",
          "boolean",
          false
        ],
        [
          "activeStep",
          "string | null",
          false
        ],
        [
          "skipValidationForBackward",
          "boolean",
          false
        ],
        [
          "showNavigation",
          "boolean",
          false
        ],
        [
          "badgeText",
          "string",
          false
        ],
        [
          "canNavigateToStep",
          "((ctx: WizardNavigateContext) => boolean)",
          false
        ]
      ],
      "events": [
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "update:expanded",
          "(...args: any[]) => any"
        ],
        [
          "expandedChange",
          "(...args: any[]) => any"
        ],
        [
          "update:activeStep",
          "(...args: any[]) => any"
        ],
        [
          "activeStepChange",
          "(...args: any[]) => any"
        ],
        [
          "navigateBlocked",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default",
        "navigation",
        "[step.id]"
      ],
      "slotProps": {
        "default": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ],
        "navigation": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete"
        ],
        "[step.id]": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ]
      }
    },
    "DynamicToolbarExpandable": {
      "props": [
        [
          "steps",
          "WizardStep[]",
          true
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "backLabel",
          "string",
          false
        ],
        [
          "nextLabel",
          "string",
          false
        ],
        [
          "completeLabel",
          "string",
          false
        ],
        [
          "canGoNext",
          "boolean",
          false
        ],
        [
          "activeStep",
          "string | null",
          false
        ],
        [
          "skipValidationForBackward",
          "boolean",
          false
        ],
        [
          "showNavigation",
          "boolean",
          false
        ],
        [
          "badgeText",
          "string",
          false
        ],
        [
          "canNavigateToStep",
          "((ctx: WizardNavigateContext) => boolean)",
          false
        ]
      ],
      "events": [
        [
          "complete",
          "(...args: any[]) => any"
        ],
        [
          "update:expanded",
          "(...args: any[]) => any"
        ],
        [
          "expandedChange",
          "(...args: any[]) => any"
        ],
        [
          "update:activeStep",
          "(...args: any[]) => any"
        ],
        [
          "activeStepChange",
          "(...args: any[]) => any"
        ],
        [
          "navigateBlocked",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default",
        "navigation",
        "[step.id]"
      ],
      "slotProps": {
        "default": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ],
        "navigation": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete"
        ],
        "[step.id]": [
          "activeStepId",
          "activeIndex",
          "totalSteps",
          "isLastStep",
          "canGoBack",
          "canGoNext",
          "goNext",
          "goBack",
          "complete",
          "step"
        ]
      }
    }
  },
  "family-button": {
    "FamilyButton": {
      "props": [
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "label",
          "string",
          false
        ]
      ],
      "events": [
        [
          "update:expanded",
          "(value: boolean) => any"
        ],
        [
          "expandedChange",
          "(value: boolean) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "close",
          "expanded"
        ]
      }
    }
  },
  "neumorph-button": {
    "NeumorphButton": {
      "props": [
        [
          "intent",
          "\\"default\\" | \\"secondary\\" | \\"primary\\" | \\"danger\\"",
          false
        ],
        [
          "size",
          "\\"large\\" | \\"medium\\" | \\"small\\"",
          false
        ],
        [
          "loading",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "fullWidth",
          "boolean",
          false
        ],
        [
          "type",
          "\\"reset\\" | \\"button\\" | \\"submit\\"",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "loading",
        "default"
      ]
    }
  },
  "texture-button": {
    "TextureButton": {
      "props": [
        [
          "variant",
          "\\"destructive\\" | \\"icon\\" | \\"secondary\\" | \\"primary\\" | \\"accent\\" | \\"minimal\\"",
          false
        ],
        [
          "size",
          "\\"default\\" | \\"sm\\" | \\"lg\\" | \\"icon\\"",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "bg-animate-button": {
    "BgAnimateButton": {
      "props": [
        [
          "variant",
          "\\"ghost\\" | \\"destructive\\" | \\"success\\" | \\"secondary\\" | \\"primary\\"",
          false
        ],
        [
          "size",
          "\\"default\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "shadow",
          "\\"flat\\" | \\"soft\\" | \\"base\\" | \\"deep\\" | \\"deeper\\"",
          false
        ],
        [
          "rounded",
          "\\"sm\\" | \\"base\\" | \\"full\\" | \\"xl\\" | \\"2xl\\" | \\"3xl\\" | \\"xs\\"",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "showBackground",
          "boolean",
          false
        ],
        [
          "animation",
          "\\"spin\\" | \\"pulse\\" | \\"spin-slow\\" | \\"spin-fast\\"",
          false
        ],
        [
          "gradient",
          "\\"default\\" | \\"ocean\\" | \\"sunset\\" | \\"sunrise\\" | \\"candy\\" | \\"forest\\" | \\"nebula\\"",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "border-beam-button": {
    "BorderBeamButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    },
    "BorderBeamIconButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    }
  },
  "metal-button": {
    "MetalButton": {
      "props": [
        [
          "paused",
          "boolean",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "preset",
          "\\"gold\\" | \\"silver\\" | \\"chromatic\\"",
          false
        ],
        [
          "theme",
          "\\"dark\\" | \\"light\\" | \\"auto\\"",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "disableGlow",
          "boolean",
          false
        ],
        [
          "metalVariant",
          "\\"button\\" | \\"circle\\"",
          false
        ],
        [
          "normalizeHostStyles",
          "boolean",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "metalFxStyle",
          "CSSProperties",
          false
        ],
        [
          "metalFxClassName",
          "string",
          false
        ],
        [
          "ringCssPx",
          "number",
          false
        ],
        [
          "shaderScale",
          "number",
          false
        ],
        [
          "reflectionTargets",
          "Target[]",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "MetalIconButton": {
      "props": [
        [
          "paused",
          "boolean",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "preset",
          "\\"gold\\" | \\"silver\\" | \\"chromatic\\"",
          false
        ],
        [
          "theme",
          "\\"dark\\" | \\"light\\" | \\"auto\\"",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "disableGlow",
          "boolean",
          false
        ],
        [
          "metalVariant",
          "\\"button\\" | \\"circle\\"",
          false
        ],
        [
          "normalizeHostStyles",
          "boolean",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "metalFxStyle",
          "CSSProperties",
          false
        ],
        [
          "metalFxClassName",
          "string",
          false
        ],
        [
          "ringCssPx",
          "number",
          false
        ],
        [
          "shaderScale",
          "number",
          false
        ],
        [
          "reflectionTargets",
          "Target[]",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "cosmic-button": {
    "CosmicButton": {
      "props": [
        [
          "as",
          "\\"a\\" | \\"button\\"",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "organic-button": {
    "OrganicButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "icon",
          "Component",
          false
        ],
        [
          "variantColor",
          "\\"secondary\\" | \\"primary\\" | \\"dither\\" | \\"toggleOff\\"",
          false
        ],
        [
          "animationSpeed",
          "\\"slow\\" | \\"normal\\" | \\"fast\\"",
          false
        ],
        [
          "size",
          "\\"md\\" | \\"sm\\" | \\"lg\\"",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "default",
        "icon"
      ]
    }
  },
  "halo-button": {
    "HaloButton": {
      "props": [
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "isLoading",
          "boolean",
          false
        ],
        [
          "loadingText",
          "string",
          false
        ],
        [
          "staggerLabel",
          "boolean",
          false
        ],
        [
          "loadingStaggerSec",
          "number",
          false
        ],
        [
          "loadingCharDurationSec",
          "number",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "type",
          "\\"reset\\" | \\"button\\" | \\"submit\\"",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "leading",
        "default",
        "trailing"
      ]
    }
  },
  "copy-button": {
    "CopyButton": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "src",
          "string",
          false
        ],
        [
          "layout",
          "\\"inline\\" | \\"overlay\\"",
          false
        ],
        [
          "variant",
          "string",
          false
        ],
        [
          "tooltip",
          "string",
          false
        ],
        [
          "resetDelay",
          "number",
          false
        ]
      ],
      "events": [
        [
          "error",
          "(error: unknown) => any"
        ],
        [
          "copied",
          "(value: string, src?: string | undefined) => any"
        ]
      ],
      "slots": [
        "trigger",
        "default"
      ],
      "slotProps": {
        "trigger": [
          "copy",
          "copied",
          "label"
        ],
        "default": [
          "copied"
        ]
      }
    }
  },
  "minimal-card": {
    "MinimalCard": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "MinimalCardImage": {
      "props": [
        [
          "alt",
          "string",
          true
        ],
        [
          "src",
          "string",
          true
        ],
        [
          "loading",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "MinimalCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "MinimalCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "MinimalCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "MinimalCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "cutout-card": {
    "CutoutCard": {
      "props": [
        [
          "hovered",
          "boolean",
          false
        ],
        [
          "defaultHovered",
          "boolean",
          false
        ],
        [
          "trackPointerHover",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:hovered",
          "(...args: any[]) => any"
        ],
        [
          "hoveredChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "hovered",
          "setHovered"
        ]
      }
    },
    "CutoutCardMedia": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCardImage": {
      "props": [
        [
          "fill",
          "boolean",
          false
        ],
        [
          "alt",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CutoutCardOverlay": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCorner": {
      "props": [
        [
          "size",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CutoutCardInsetLabel": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCardPin": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "CutoutCardAction": {
      "props": [
        [
          "revealOnHover",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "texture-card": {
    "TextureCard": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardStyled": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TextureSeparator": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "shift-card": {
    "ShiftCard": {
      "props": [
        [
          "topContent",
          "string",
          false
        ],
        [
          "middleContent",
          "string",
          false
        ],
        [
          "topAnimateContent",
          "string",
          false
        ],
        [
          "bottomContent",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "topContent",
        "middleContent",
        "default",
        "topAnimateContent",
        "bottomContent"
      ]
    },
    "ShiftCardHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ShiftCardContent": {
      "props": [
        [
          "isHovered",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "folded-card": {
    "FoldedCard": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardFold": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardLink": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardBorder": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardPreview": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardGrid": {
      "props": [
        [
          "rows",
          "number",
          false
        ],
        [
          "columns",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FoldedCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardHeading": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardBadge": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "FoldedCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ChatTail": {
      "props": [
        [
          "isLight",
          "boolean",
          false
        ],
        [
          "side",
          "\\"right\\" | \\"left\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "shadow-card": {
    "ShadowCard": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ShadowCardBackdrop": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ShadowCardBevel": {
      "props": [
        [
          "barClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ShadowCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ShadowCardGlow": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ShadowCardPixelGradient": {
      "props": [
        [
          "colors",
          "string[][]",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ShadowCardVerticalText": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "organic-card": {
    "OrganicCard": {
      "props": [
        [
          "href",
          "string",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardBody": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardImage": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardEyebrow": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardFooterLabel": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OrganicCardFooterIcon": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "organic-card-small": {
    "OrganicCardSmall": {
      "props": [
        [
          "image",
          "string",
          true
        ],
        [
          "category",
          "string",
          true
        ],
        [
          "date",
          "string",
          true
        ],
        [
          "title",
          "string",
          true
        ],
        [
          "imageAlt",
          "string",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "surfaceColor",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "halo-card": {
    "HaloCard": {
      "props": [
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "interactive",
          "boolean",
          false
        ],
        [
          "padding",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardAction": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardButton": {
      "props": [
        [
          "size",
          "string",
          false
        ],
        [
          "variant",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HaloCardPolished": {
      "props": [
        [
          "translucent",
          "boolean",
          false
        ],
        [
          "interactive",
          "boolean",
          false
        ],
        [
          "padding",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "border-beam-card": {
    "BorderBeamCard": {
      "props": [
        [
          "active",
          "boolean",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "BorderBeamTheme",
          false
        ],
        [
          "size",
          "string",
          false
        ],
        [
          "beamSize",
          "\\"md\\" | \\"line\\" | \\"sm\\" | \\"lg\\"",
          false
        ],
        [
          "staticColors",
          "boolean | string[]",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "borderRadius",
          "string | number",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "saturation",
          "number",
          false
        ],
        [
          "hueRange",
          "number | number[]",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "borderBeamStyle",
          "CSSProperties",
          false
        ],
        [
          "borderBeamClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "cardClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "activate",
          "(...args: any[]) => any"
        ],
        [
          "deactivate",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardAction": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "BorderBeamCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "expandable": {
    "Expandable": {
      "props": [
        [
          "modelValue",
          "boolean",
          false
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "transitionDuration",
          "number",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "expandDirection",
          "ExpandDirection",
          false
        ],
        [
          "expandBehavior",
          "\\"push\\" | \\"replace\\"",
          false
        ],
        [
          "initialDelay",
          "number",
          false
        ],
        [
          "easeType",
          "ExpandEase",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "toggle",
          "(...args: any[]) => any"
        ],
        [
          "update:expanded",
          "(...args: any[]) => any"
        ],
        [
          "expandStart",
          "(...args: any[]) => any"
        ],
        [
          "expandEnd",
          "(...args: any[]) => any"
        ],
        [
          "collapseStart",
          "(...args: any[]) => any"
        ],
        [
          "collapseEnd",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isExpanded",
          "toggleExpand"
        ]
      }
    },
    "ExpandableContent": {
      "props": [
        [
          "stagger",
          "boolean",
          false
        ],
        [
          "preset",
          "string",
          false
        ],
        [
          "keepMounted",
          "boolean",
          false
        ],
        [
          "staggerChildren",
          "number",
          false
        ],
        [
          "animateIn",
          "ExpandAnimation",
          false
        ],
        [
          "animateOut",
          "ExpandAnimation",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ExpandableCard": {
      "props": [
        [
          "hoverToExpand",
          "boolean",
          false
        ],
        [
          "collapsedSize",
          "Dimensions",
          false
        ],
        [
          "expandedSize",
          "Dimensions",
          false
        ],
        [
          "expandDelay",
          "number",
          false
        ],
        [
          "collapseDelay",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isExpanded"
        ]
      }
    },
    "ExpandableTrigger": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ExpandableCardHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ExpandableCardContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "ExpandableCardFooter": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "hero-dithering": {
    "HeroDithering": {
      "props": [
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "headingWrapClassName",
          "string",
          false
        ],
        [
          "descriptionWrapClassName",
          "string",
          false
        ],
        [
          "ctaWrapClassName",
          "string",
          false
        ],
        [
          "badgesWrapClassName",
          "string",
          false
        ],
        [
          "visualClassName",
          "string",
          false
        ],
        [
          "mobileVisualClassName",
          "string",
          false
        ],
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "subtitle",
        "description",
        "cta",
        "badge",
        "default",
        "visual",
        "mobileVisual"
      ],
      "slotProps": {
        "cta": [
          "cta",
          "options"
        ],
        "badge": [
          "tech",
          "index",
          "badge"
        ],
        "visual": [
          "options"
        ],
        "mobileVisual": [
          "options"
        ]
      }
    },
    "HeroDitheringRoot": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "mergedDesktopShaderProps",
          "mergedMobileShaderProps",
          "mergedCtaProps",
          "srTitle",
          "title",
          "subtitle",
          "headingClassName",
          "description",
          "descriptionClassName",
          "showCta",
          "ctaProps",
          "renderCta",
          "showBadges",
          "techStack",
          "renderBadge",
          "desktopShaderProps",
          "desktopClassName",
          "mobileShaderProps",
          "colors",
          "colorBack",
          "angle1",
          "angle2",
          "length",
          "edges",
          "blur",
          "fadeIn",
          "fadeOut",
          "density",
          "gradient",
          "fit",
          "scale",
          "rotation",
          "originX",
          "originY",
          "offsetX",
          "offsetY",
          "worldWidth",
          "worldHeight",
          "speed",
          "frame",
          "size",
          "type",
          "colorFront",
          "image",
          "contour",
          "angle",
          "noise",
          "innerGlow",
          "outerGlow",
          "colorTint",
          "repetition",
          "shiftRed",
          "shiftBlue",
          "softness",
          "distortion",
          "radius",
          "focalDistance",
          "focalAngle",
          "falloff",
          "mixing",
          "distortionShift",
          "distortionFreq",
          "grainMixer",
          "grainOverlay",
          "shape",
          "width",
          "height",
          "maxPixelCount",
          "minPixelRatio"
        ]
      }
    },
    "HeroDitheringContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroDitheringContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroDitheringHeading": {
      "props": [
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "title",
        "subtitle"
      ]
    },
    "HeroDitheringDescription": {
      "props": [
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroDitheringActions": {
      "props": [
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "cta",
          "options"
        ]
      }
    },
    "HeroDitheringCTA": {
      "props": [
        [
          "label",
          "VNodeChild",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "buttonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(e: MouseEvent) => void"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "HeroDitheringBadges": {
      "props": [
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tech",
          "index",
          "badge"
        ]
      }
    },
    "HeroDitheringVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    },
    "HeroDitheringMobileVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    }
  },
  "hero-color-panel": {
    "HeroColorPanels": {
      "props": [
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "headingWrapClassName",
          "string",
          false
        ],
        [
          "descriptionWrapClassName",
          "string",
          false
        ],
        [
          "ctaWrapClassName",
          "string",
          false
        ],
        [
          "badgesWrapClassName",
          "string",
          false
        ],
        [
          "visualClassName",
          "string",
          false
        ],
        [
          "mobileVisualClassName",
          "string",
          false
        ],
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "subtitle",
        "description",
        "cta",
        "badge",
        "default",
        "visual",
        "mobileVisual"
      ],
      "slotProps": {
        "cta": [
          "cta",
          "options"
        ],
        "badge": [
          "tech",
          "index",
          "badge"
        ],
        "visual": [
          "options"
        ],
        "mobileVisual": [
          "options"
        ]
      }
    },
    "HeroColorPanelsRoot": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "mergedDesktopShaderProps",
          "mergedMobileShaderProps",
          "mergedCtaProps",
          "srTitle",
          "title",
          "subtitle",
          "headingClassName",
          "description",
          "descriptionClassName",
          "showCta",
          "ctaProps",
          "renderCta",
          "showBadges",
          "techStack",
          "renderBadge",
          "desktopShaderProps",
          "desktopClassName",
          "mobileShaderProps",
          "colors",
          "colorBack",
          "angle1",
          "angle2",
          "length",
          "edges",
          "blur",
          "fadeIn",
          "fadeOut",
          "density",
          "gradient",
          "fit",
          "scale",
          "rotation",
          "originX",
          "originY",
          "offsetX",
          "offsetY",
          "worldWidth",
          "worldHeight",
          "speed",
          "frame",
          "size",
          "type",
          "colorFront",
          "image",
          "contour",
          "angle",
          "noise",
          "innerGlow",
          "outerGlow",
          "colorTint",
          "repetition",
          "shiftRed",
          "shiftBlue",
          "softness",
          "distortion",
          "radius",
          "focalDistance",
          "focalAngle",
          "falloff",
          "mixing",
          "distortionShift",
          "distortionFreq",
          "grainMixer",
          "grainOverlay",
          "shape",
          "width",
          "height",
          "maxPixelCount",
          "minPixelRatio"
        ]
      }
    },
    "HeroColorPanelsContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroColorPanelsContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroColorPanelsHeading": {
      "props": [
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "title",
        "subtitle"
      ]
    },
    "HeroColorPanelsDescription": {
      "props": [
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroColorPanelsActions": {
      "props": [
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "cta",
          "options"
        ]
      }
    },
    "HeroColorPanelsCTA": {
      "props": [
        [
          "label",
          "VNodeChild",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "buttonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(e: MouseEvent) => void"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "HeroColorPanelsBadges": {
      "props": [
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tech",
          "index",
          "badge"
        ]
      }
    },
    "HeroColorPanelsVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    },
    "HeroColorPanelsMobileVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    }
  },
  "hero-heatmap": {
    "HeroHeatmap": {
      "props": [
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "headingWrapClassName",
          "string",
          false
        ],
        [
          "descriptionWrapClassName",
          "string",
          false
        ],
        [
          "ctaWrapClassName",
          "string",
          false
        ],
        [
          "badgesWrapClassName",
          "string",
          false
        ],
        [
          "visualClassName",
          "string",
          false
        ],
        [
          "mobileVisualClassName",
          "string",
          false
        ],
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "subtitle",
        "description",
        "cta",
        "badge",
        "default",
        "visual",
        "mobileVisual"
      ],
      "slotProps": {
        "cta": [
          "cta",
          "options"
        ],
        "badge": [
          "tech",
          "index",
          "badge"
        ],
        "visual": [
          "options"
        ],
        "mobileVisual": [
          "options"
        ]
      }
    },
    "HeroHeatmapRoot": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "mergedDesktopShaderProps",
          "mergedMobileShaderProps",
          "mergedCtaProps",
          "srTitle",
          "title",
          "subtitle",
          "headingClassName",
          "description",
          "descriptionClassName",
          "showCta",
          "ctaProps",
          "renderCta",
          "showBadges",
          "techStack",
          "renderBadge",
          "desktopShaderProps",
          "desktopClassName",
          "mobileShaderProps",
          "colors",
          "colorBack",
          "angle1",
          "angle2",
          "length",
          "edges",
          "blur",
          "fadeIn",
          "fadeOut",
          "density",
          "gradient",
          "fit",
          "scale",
          "rotation",
          "originX",
          "originY",
          "offsetX",
          "offsetY",
          "worldWidth",
          "worldHeight",
          "speed",
          "frame",
          "size",
          "type",
          "colorFront",
          "image",
          "contour",
          "angle",
          "noise",
          "innerGlow",
          "outerGlow",
          "colorTint",
          "repetition",
          "shiftRed",
          "shiftBlue",
          "softness",
          "distortion",
          "radius",
          "focalDistance",
          "focalAngle",
          "falloff",
          "mixing",
          "distortionShift",
          "distortionFreq",
          "grainMixer",
          "grainOverlay",
          "shape",
          "width",
          "height",
          "maxPixelCount",
          "minPixelRatio"
        ]
      }
    },
    "HeroHeatmapContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroHeatmapContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroHeatmapHeading": {
      "props": [
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "title",
        "subtitle"
      ]
    },
    "HeroHeatmapDescription": {
      "props": [
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroHeatmapActions": {
      "props": [
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "cta",
          "options"
        ]
      }
    },
    "HeroHeatmapCTA": {
      "props": [
        [
          "label",
          "VNodeChild",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "buttonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(e: MouseEvent) => void"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "HeroHeatmapBadges": {
      "props": [
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tech",
          "index",
          "badge"
        ]
      }
    },
    "HeroHeatmapVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    },
    "HeroHeatmapMobileVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    }
  },
  "hero-liquid-metal": {
    "HeroLiquidMetal": {
      "props": [
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "headingWrapClassName",
          "string",
          false
        ],
        [
          "descriptionWrapClassName",
          "string",
          false
        ],
        [
          "ctaWrapClassName",
          "string",
          false
        ],
        [
          "badgesWrapClassName",
          "string",
          false
        ],
        [
          "visualClassName",
          "string",
          false
        ],
        [
          "mobileVisualClassName",
          "string",
          false
        ],
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "subtitle",
        "description",
        "cta",
        "badge",
        "default",
        "visual",
        "mobileVisual"
      ],
      "slotProps": {
        "cta": [
          "cta",
          "options"
        ],
        "badge": [
          "tech",
          "index",
          "badge"
        ],
        "visual": [
          "options"
        ],
        "mobileVisual": [
          "options"
        ]
      }
    },
    "HeroLiquidMetalRoot": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "mergedDesktopShaderProps",
          "mergedMobileShaderProps",
          "mergedCtaProps",
          "srTitle",
          "title",
          "subtitle",
          "headingClassName",
          "description",
          "descriptionClassName",
          "showCta",
          "ctaProps",
          "renderCta",
          "showBadges",
          "techStack",
          "renderBadge",
          "desktopShaderProps",
          "desktopClassName",
          "mobileShaderProps",
          "colors",
          "colorBack",
          "angle1",
          "angle2",
          "length",
          "edges",
          "blur",
          "fadeIn",
          "fadeOut",
          "density",
          "gradient",
          "fit",
          "scale",
          "rotation",
          "originX",
          "originY",
          "offsetX",
          "offsetY",
          "worldWidth",
          "worldHeight",
          "speed",
          "frame",
          "size",
          "type",
          "colorFront",
          "image",
          "contour",
          "angle",
          "noise",
          "innerGlow",
          "outerGlow",
          "colorTint",
          "repetition",
          "shiftRed",
          "shiftBlue",
          "softness",
          "distortion",
          "radius",
          "focalDistance",
          "focalAngle",
          "falloff",
          "mixing",
          "distortionShift",
          "distortionFreq",
          "grainMixer",
          "grainOverlay",
          "shape",
          "width",
          "height",
          "maxPixelCount",
          "minPixelRatio"
        ]
      }
    },
    "HeroLiquidMetalContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroLiquidMetalContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroLiquidMetalHeading": {
      "props": [
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "title",
        "subtitle"
      ]
    },
    "HeroLiquidMetalDescription": {
      "props": [
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroLiquidMetalActions": {
      "props": [
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "cta",
          "options"
        ]
      }
    },
    "HeroLiquidMetalCTA": {
      "props": [
        [
          "label",
          "VNodeChild",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "buttonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(e: MouseEvent) => void"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "HeroLiquidMetalBadges": {
      "props": [
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tech",
          "index",
          "badge"
        ]
      }
    },
    "HeroLiquidMetalVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    },
    "HeroLiquidMetalMobileVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    }
  },
  "hero-static-radial-gradient": {
    "HeroStaticRadialGradient": {
      "props": [
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "headingWrapClassName",
          "string",
          false
        ],
        [
          "descriptionWrapClassName",
          "string",
          false
        ],
        [
          "ctaWrapClassName",
          "string",
          false
        ],
        [
          "badgesWrapClassName",
          "string",
          false
        ],
        [
          "visualClassName",
          "string",
          false
        ],
        [
          "mobileVisualClassName",
          "string",
          false
        ],
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "subtitle",
        "description",
        "cta",
        "badge",
        "default",
        "visual",
        "mobileVisual"
      ],
      "slotProps": {
        "cta": [
          "cta",
          "options"
        ],
        "badge": [
          "tech",
          "index",
          "badge"
        ],
        "visual": [
          "options"
        ],
        "mobileVisual": [
          "options"
        ]
      }
    },
    "HeroStaticRadialGradientRoot": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ],
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ],
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ],
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "colors",
          "string[]",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "angle1",
          "number",
          false
        ],
        [
          "angle2",
          "number",
          false
        ],
        [
          "length",
          "number",
          false
        ],
        [
          "edges",
          "boolean",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "fadeIn",
          "number",
          false
        ],
        [
          "fadeOut",
          "number",
          false
        ],
        [
          "density",
          "number",
          false
        ],
        [
          "gradient",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "speed",
          "number",
          false
        ],
        [
          "frame",
          "number",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "type",
          "\\"random\\" | \\"2x2\\" | \\"4x4\\" | \\"8x8\\"",
          false
        ],
        [
          "colorFront",
          "string",
          false
        ],
        [
          "image",
          "((string | HTMLImageElement) & (string | HTMLImageElement | undefined))",
          false
        ],
        [
          "contour",
          "number",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "noise",
          "number",
          false
        ],
        [
          "innerGlow",
          "number",
          false
        ],
        [
          "outerGlow",
          "number",
          false
        ],
        [
          "colorTint",
          "string",
          false
        ],
        [
          "repetition",
          "number",
          false
        ],
        [
          "shiftRed",
          "number",
          false
        ],
        [
          "shiftBlue",
          "number",
          false
        ],
        [
          "softness",
          "number",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "radius",
          "number",
          false
        ],
        [
          "focalDistance",
          "number",
          false
        ],
        [
          "focalAngle",
          "number",
          false
        ],
        [
          "falloff",
          "number",
          false
        ],
        [
          "mixing",
          "number",
          false
        ],
        [
          "distortionShift",
          "number",
          false
        ],
        [
          "distortionFreq",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "shape",
          "\\"none\\" | \\"circle\\" | \\"simplex\\" | \\"warp\\" | \\"dots\\" | \\"wave\\" | \\"ripple\\" | \\"swirl\\" | \\"sphere\\" | \\"daisy\\" | \\"diamond\\" | \\"metaballs\\"",
          false
        ],
        [
          "width",
          "string | number",
          false
        ],
        [
          "height",
          "string | number",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ],
        [
          "minPixelRatio",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "mergedDesktopShaderProps",
          "mergedMobileShaderProps",
          "mergedCtaProps",
          "srTitle",
          "title",
          "subtitle",
          "headingClassName",
          "description",
          "descriptionClassName",
          "showCta",
          "ctaProps",
          "renderCta",
          "showBadges",
          "techStack",
          "renderBadge",
          "desktopShaderProps",
          "desktopClassName",
          "mobileShaderProps",
          "colors",
          "colorBack",
          "angle1",
          "angle2",
          "length",
          "edges",
          "blur",
          "fadeIn",
          "fadeOut",
          "density",
          "gradient",
          "fit",
          "scale",
          "rotation",
          "originX",
          "originY",
          "offsetX",
          "offsetY",
          "worldWidth",
          "worldHeight",
          "speed",
          "frame",
          "size",
          "type",
          "colorFront",
          "image",
          "contour",
          "angle",
          "noise",
          "innerGlow",
          "outerGlow",
          "colorTint",
          "repetition",
          "shiftRed",
          "shiftBlue",
          "softness",
          "distortion",
          "radius",
          "focalDistance",
          "focalAngle",
          "falloff",
          "mixing",
          "distortionShift",
          "distortionFreq",
          "grainMixer",
          "grainOverlay",
          "shape",
          "width",
          "height",
          "maxPixelCount",
          "minPixelRatio"
        ]
      }
    },
    "HeroStaticRadialGradientContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroStaticRadialGradientContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroStaticRadialGradientHeading": {
      "props": [
        [
          "title",
          "VNodeChild",
          false
        ],
        [
          "subtitle",
          "VNodeChild",
          false
        ],
        [
          "headingClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "title",
        "subtitle"
      ]
    },
    "HeroStaticRadialGradientDescription": {
      "props": [
        [
          "description",
          "VNodeChild",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "HeroStaticRadialGradientActions": {
      "props": [
        [
          "showCta",
          "boolean",
          false
        ],
        [
          "ctaProps",
          "Partial<HeroCTAProps>",
          false
        ],
        [
          "renderCta",
          "((cta: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "cta",
          "options"
        ]
      }
    },
    "HeroStaticRadialGradientCTA": {
      "props": [
        [
          "label",
          "VNodeChild",
          false
        ],
        [
          "href",
          "string",
          false
        ],
        [
          "target",
          "string",
          false
        ],
        [
          "rel",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "buttonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(e: MouseEvent) => void"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "HeroStaticRadialGradientBadges": {
      "props": [
        [
          "showBadges",
          "boolean",
          false
        ],
        [
          "techStack",
          "HeroTechItem[]",
          false
        ],
        [
          "renderBadge",
          "((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tech",
          "index",
          "badge"
        ]
      }
    },
    "HeroStaticRadialGradientVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    },
    "HeroStaticRadialGradientMobileVisual": {
      "props": [
        [
          "desktopShaderProps",
          "HeroShaderParams",
          false
        ],
        [
          "desktopClassName",
          "string",
          false
        ],
        [
          "mobileShaderProps",
          "HeroShaderParams",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "options"
        ]
      }
    }
  },
  "bg-media": {
    "BackgroundMedia": {
      "props": [
        [
          "src",
          "string",
          true
        ],
        [
          "variant",
          "\\"none\\" | \\"dark\\" | \\"light\\"",
          false
        ],
        [
          "type",
          "\\"image\\" | \\"video\\"",
          false
        ],
        [
          "alt",
          "string",
          false
        ],
        [
          "poster",
          "string",
          false
        ],
        [
          "loop",
          "boolean",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "ended",
          "() => any"
        ],
        [
          "error",
          "(reason: unknown) => any"
        ],
        [
          "pause",
          "() => any"
        ],
        [
          "play",
          "() => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "marketing-hero-analytics": {
    "AnalyticsHero": {
      "props": [
        [
          "data",
          "AnalyticsHeroChartDatum[]",
          false
        ],
        [
          "sources",
          "AnalyticsHeroSource[]",
          false
        ],
        [
          "logs",
          "AnalyticsHeroLog[]",
          false
        ],
        [
          "logsTimestamp",
          "string",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "deployLabel",
          "string",
          false
        ],
        [
          "demoLabel",
          "string",
          false
        ]
      ],
      "events": [
        [
          "hover",
          "(i: number | null) => any"
        ],
        [
          "deploy",
          "() => any"
        ],
        [
          "demo",
          "() => any"
        ]
      ],
      "slots": [
        "actions",
        "title",
        "description",
        "visual"
      ],
      "slotProps": {
        "visual": [
          "logs",
          "sources"
        ]
      }
    },
    "AnalyticsHeroCrosshair": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "AnalyticsHeroGridLines": {
      "props": [
        [
          "cols",
          "number",
          true
        ],
        [
          "rows",
          "number",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnalyticsHeroChart": {
      "props": [
        [
          "data",
          "AnalyticsHeroChartDatum[]",
          true
        ],
        [
          "hovered",
          "number | null",
          false
        ]
      ],
      "events": [
        [
          "hover",
          "(index: number | null) => void"
        ]
      ],
      "slots": []
    },
    "AnalyticsHeroTooltip": {
      "props": [
        [
          "data",
          "AnalyticsHeroChartDatum[]",
          true
        ],
        [
          "index",
          "number | null",
          true
        ],
        [
          "containerRef",
          "HTMLElement | null",
          false
        ],
        [
          "sectionRef",
          "HTMLElement | null",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnalyticsHeroAppLogs": {
      "props": [
        [
          "logs",
          "AnalyticsHeroLog[]",
          true
        ],
        [
          "timestamp",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnalyticsHeroTopSources": {
      "props": [
        [
          "sources",
          "AnalyticsHeroSource[]",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnalyticsHeroCopy": {
      "props": [
        [
          "visible",
          "boolean",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "deployLabel",
          "string",
          false
        ],
        [
          "demoLabel",
          "string",
          false
        ]
      ],
      "events": [
        [
          "deploy",
          "() => void"
        ],
        [
          "demo",
          "() => void"
        ]
      ],
      "slots": [
        "title",
        "description",
        "actions"
      ]
    },
    "AnalyticsHeroVisual": {
      "props": [
        [
          "logs",
          "AnalyticsHeroLog[]",
          true
        ],
        [
          "sources",
          "AnalyticsHeroSource[]",
          true
        ],
        [
          "logsTimestamp",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "marketing-feature-code": {
    "NetworkPolicySection": {
      "props": [
        [
          "features",
          "NetworkPolicyFeature[]",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "eyebrow",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "code",
          "string",
          false
        ],
        [
          "language",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "eyebrow",
        "title",
        "description",
        "default"
      ]
    },
    "NetworkPolicy": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyContainer": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyHeader": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyEyebrow": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyGrid": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatures": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatureItem": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatureIcon": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatureText": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatureTitle": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyFeatureDescription": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyCode": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyCodeLine": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyKeyword": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyMethod": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyString": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyComment": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "NetworkPolicyCodeBlock": {
      "props": [
        [
          "codeToCopy",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "feature-sticky-section": {
    "OSSSection": {
      "props": [
        [
          "projects",
          "OSSProject[]",
          false
        ]
      ],
      "events": [],
      "slots": [
        "image"
      ],
      "slotProps": {
        "image": [
          "project",
          "index"
        ]
      }
    },
    "StickySection.Root": {
      "props": [
        [
          "defaultValue",
          "number",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "modelValue",
          "number",
          false
        ],
        [
          "value",
          "number",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(...args: any[]) => any"
        ],
        [
          "update:value",
          "(...args: any[]) => any"
        ],
        [
          "valueChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "activeIndex",
          "scrollToPanel"
        ]
      }
    },
    "StickySection.List": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "StickySection.Item": {
      "props": [
        [
          "index",
          "number",
          true
        ],
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "StickySection.Trigger": {
      "props": [
        [
          "index",
          "number",
          true
        ],
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "active"
        ]
      }
    },
    "StickySection.Content": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "StickySection.Panel": {
      "props": [
        [
          "index",
          "number",
          true
        ],
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "active"
        ]
      }
    },
    "StickySection.Wrapper": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OSSSectionComponents.Container": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.Sidebar": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.SidebarList": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.SidebarItem": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.Panels": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.PanelGrid": {
      "props": [
        [
          "withBottomBorder",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.PanelContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "OSSSectionComponents.PanelImage": {
      "props": [
        [
          "src",
          "string",
          true
        ],
        [
          "alt",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "feature-carousel": {
    "FeatureCarousel": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "description",
          "string",
          true
        ],
        [
          "image",
          "FeatureImageSet",
          true
        ],
        [
          "bgClass",
          "string",
          false
        ],
        [
          "step1img1Class",
          "string",
          false
        ],
        [
          "step1img2Class",
          "string",
          false
        ],
        [
          "step2img1Class",
          "string",
          false
        ],
        [
          "step2img2Class",
          "string",
          false
        ],
        [
          "step3imgClass",
          "string",
          false
        ],
        [
          "step4imgClass",
          "string",
          false
        ],
        [
          "steps",
          "FeatureStep[]",
          false
        ],
        [
          "interval",
          "number",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(step: number) => any"
        ]
      ],
      "slots": []
    }
  },
  "logo-carousel": {
    "LogoCarousel": {
      "props": [
        [
          "columnCount",
          "number",
          false
        ],
        [
          "logos",
          "CarouselLogo[]",
          false
        ],
        [
          "interval",
          "number",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "logo"
        ]
      }
    }
  },
  "tweet-grid": {
    "TweetGrid": {
      "props": [
        [
          "tweets",
          "(string | TweetItem)[]",
          true
        ],
        [
          "columns",
          "1 | 2 | 3 | 4 | 5",
          false
        ],
        [
          "spacing",
          "\\"md\\" | \\"sm\\" | \\"lg\\"",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "tweet",
          "index"
        ]
      }
    }
  },
  "gateway-endpoint-illustration": {
    "GatewayEndpoint": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "circleStrokeColor",
          "string",
          false
        ],
        [
          "centerCircleStroke",
          "string",
          false
        ],
        [
          "logoColor",
          "string",
          false
        ],
        [
          "iconColor",
          "string",
          false
        ],
        [
          "inputLineColor",
          "string",
          false
        ],
        [
          "topLeftLineColor",
          "string",
          false
        ],
        [
          "bottomLeftLineColor",
          "string",
          false
        ],
        [
          "topRightLineColor",
          "string",
          false
        ],
        [
          "bottomRightLineColor",
          "string",
          false
        ],
        [
          "iconBoxFill",
          "string",
          false
        ],
        [
          "iconBoxStroke",
          "string",
          false
        ],
        [
          "showRadialCircles",
          "boolean",
          false
        ],
        [
          "topLeftIcon",
          "VNodeChild",
          false
        ],
        [
          "topRightIcon",
          "VNodeChild",
          false
        ],
        [
          "bottomLeftIcon",
          "VNodeChild",
          false
        ],
        [
          "bottomRightIcon",
          "VNodeChild",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "topLeftIcon",
        "topRightIcon",
        "bottomLeftIcon",
        "bottomRightIcon"
      ]
    },
    "GatewayEndpointSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointDefs": {
      "props": [
        [
          "ids",
          "GatewayEndpointIds",
          true
        ],
        [
          "circleStrokeColor",
          "string",
          true
        ],
        [
          "backgroundColor",
          "string",
          true
        ],
        [
          "inputLineColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointScene": {
      "props": [
        [
          "ids",
          "GatewayEndpointIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointBackground": {
      "props": [
        [
          "backgroundColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointRadialCircles": {
      "props": [
        [
          "ids",
          "GatewayEndpointIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointInputLine": {
      "props": [
        [
          "ids",
          "GatewayEndpointIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointConnectionLines": {
      "props": [
        [
          "topLeftLineColor",
          "string",
          true
        ],
        [
          "bottomLeftLineColor",
          "string",
          true
        ],
        [
          "topRightLineColor",
          "string",
          true
        ],
        [
          "bottomRightLineColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointCenter": {
      "props": [
        [
          "logoColor",
          "string",
          true
        ],
        [
          "centerCircleStroke",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayEndpointIconBubble": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "y",
          "number",
          true
        ],
        [
          "fill",
          "string",
          true
        ],
        [
          "stroke",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "OpenAIIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnthropicIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "XAIIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "MoreIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "EndpointVercelLogo": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "gateway-route-illustration": {
    "GatewayRouting": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "borderColor",
          "string",
          false
        ],
        [
          "iconBoxFill",
          "string",
          false
        ],
        [
          "iconBoxStroke",
          "string",
          false
        ],
        [
          "logoColor",
          "string",
          false
        ],
        [
          "innerCircleColor",
          "string",
          false
        ],
        [
          "topArcColor",
          "string",
          false
        ],
        [
          "bottomArcColor",
          "string",
          false
        ],
        [
          "leftArcColor",
          "string",
          false
        ],
        [
          "iconColor",
          "string",
          false
        ],
        [
          "topIcon",
          "VNodeChild",
          false
        ],
        [
          "leftIcon",
          "VNodeChild",
          false
        ],
        [
          "rightIcon",
          "VNodeChild",
          false
        ],
        [
          "showGradientRing",
          "boolean",
          false
        ],
        [
          "gradientColor",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "topIcon",
        "leftIcon",
        "rightIcon"
      ]
    },
    "GatewayRoutingSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingDefs": {
      "props": [
        [
          "ids",
          "GatewayRoutingIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingScene": {
      "props": [
        [
          "ids",
          "GatewayRoutingIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingBackground": {
      "props": [
        [
          "backgroundColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingGradientRing": {
      "props": [
        [
          "ids",
          "GatewayRoutingIds",
          true
        ],
        [
          "gradientColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingArcs": {
      "props": [
        [
          "topArcColor",
          "string",
          true
        ],
        [
          "bottomArcColor",
          "string",
          true
        ],
        [
          "leftArcColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingIconBubble": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "y",
          "number",
          true
        ],
        [
          "fill",
          "string",
          true
        ],
        [
          "stroke",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayRoutingCenter": {
      "props": [
        [
          "logoColor",
          "string",
          true
        ],
        [
          "innerCircleColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GeminiIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RoutingAnthropicIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CohereIcon": {
      "props": [
        [
          "color",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "gateway-svg-illustration": {
    "GatewayOverhead": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "borderColor",
          "string",
          false
        ],
        [
          "leftLineColor",
          "string",
          false
        ],
        [
          "centerLineColor",
          "string",
          false
        ],
        [
          "rightLineColor",
          "string",
          false
        ],
        [
          "logoColor",
          "string",
          false
        ],
        [
          "iconColor",
          "string",
          false
        ],
        [
          "showBackgroundGrid",
          "boolean",
          false
        ],
        [
          "leftIcon",
          "VNodeChild",
          false
        ],
        [
          "centerIcon",
          "VNodeChild",
          false
        ],
        [
          "rightIcon",
          "VNodeChild",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "leftIcon",
        "centerIcon",
        "rightIcon"
      ]
    },
    "GatewayOverheadSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadDefs": {
      "props": [
        [
          "ids",
          "GatewayOverheadIds",
          true
        ],
        [
          "borderColor",
          "string",
          true
        ],
        [
          "backgroundColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadScene": {
      "props": [
        [
          "ids",
          "GatewayOverheadIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadBackground": {
      "props": [
        [
          "backgroundColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadBackgroundGrid": {
      "props": [
        [
          "ids",
          "GatewayOverheadIds",
          true
        ],
        [
          "borderColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadBottomLine": {
      "props": [
        [
          "ids",
          "GatewayOverheadIds",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadNodeBox": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "borderColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadCenterIcon": {
      "props": [
        [
          "iconColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadCenterLine": {
      "props": [
        [
          "centerLineColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadRightLine": {
      "props": [
        [
          "rightLineColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadLeftLine": {
      "props": [
        [
          "leftLineColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "GatewayOverheadHub": {
      "props": [
        [
          "ids",
          "GatewayOverheadIds",
          true
        ],
        [
          "backgroundColor",
          "string",
          true
        ],
        [
          "logoColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "illustration-card-grid": {
    "IllustrationCardGrid": {
      "props": [
        [
          "items",
          "IllustrationCardGridItem[]",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "contentClassName",
          "string",
          false
        ],
        [
          "cardClassName",
          "string",
          false
        ],
        [
          "descriptionClassName",
          "string",
          false
        ],
        [
          "titleClassName",
          "string",
          false
        ],
        [
          "illustrationClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "title",
        "description",
        "illustration"
      ],
      "slotProps": {
        "title": [
          "item",
          "index"
        ],
        "description": [
          "item",
          "index"
        ],
        "illustration": [
          "item",
          "index"
        ]
      }
    }
  },
  "illustration-cursor": {
    "Cursor": {
      "props": [
        [
          "color",
          "string",
          true
        ],
        [
          "name",
          "string",
          true
        ],
        [
          "side",
          "CursorSide",
          false
        ],
        [
          "delay",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CursorSvg": {
      "props": [
        [
          "flip",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "illustration-comment-bubble": {
    "CommentBubble": {
      "props": [
        [
          "user",
          "string",
          true
        ],
        [
          "color",
          "string",
          false
        ],
        [
          "deviceIcons",
          "(\\"phone\\" | \\"compass\\" | \\"desktop\\" | \\"chrome\\")[]",
          false
        ],
        [
          "imageUrl",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "avatar",
        "default",
        "cursor"
      ]
    },
    "Code": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "illustration-fluid-rendering": {
    "FluidRendering": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "cardFill",
          "string",
          false
        ],
        [
          "cardStroke",
          "string",
          false
        ],
        [
          "browserDotColor",
          "string",
          false
        ],
        [
          "placeholderFill",
          "string",
          false
        ],
        [
          "placeholderStroke",
          "string",
          false
        ],
        [
          "dashedStroke",
          "string",
          false
        ],
        [
          "imagePlaceholderFill",
          "string",
          false
        ],
        [
          "lineColorTeal",
          "string",
          false
        ],
        [
          "lineColorBlue",
          "string",
          false
        ],
        [
          "lineColorOrange",
          "string",
          false
        ],
        [
          "lineColorRed",
          "string",
          false
        ],
        [
          "connectorFill",
          "string",
          false
        ],
        [
          "connectorStroke",
          "string",
          false
        ],
        [
          "connectorLineColor",
          "string",
          false
        ],
        [
          "logoColor",
          "string",
          false
        ],
        [
          "textColor",
          "string",
          false
        ],
        [
          "mutedTextColor",
          "string",
          false
        ],
        [
          "topIcon",
          "VNodeChild",
          false
        ],
        [
          "upperMidIcon",
          "VNodeChild",
          false
        ],
        [
          "lowerMidIcon",
          "VNodeChild",
          false
        ],
        [
          "bottomIcon",
          "VNodeChild",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "topIcon",
        "upperMidIcon",
        "lowerMidIcon",
        "bottomIcon"
      ]
    },
    "FluidRenderingShopifyIcon": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidRenderingBigCommerceIcon": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidRenderingContentfulIcon": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidRenderingStoreIcon": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "illustration-globe-vercel": {
    "DeployGlobe": {
      "props": [
        [
          "status",
          "DeployStatus",
          false
        ],
        [
          "nodes",
          "DeployNode[]",
          false
        ],
        [
          "accentColor",
          "string",
          false
        ],
        [
          "duration",
          "number",
          false
        ]
      ],
      "events": [
        [
          "replay",
          "() => void"
        ]
      ],
      "slots": []
    },
    "GlobeWireframe": {
      "props": [
        [
          "cx",
          "number",
          true
        ],
        [
          "cy",
          "number",
          true
        ],
        [
          "radius",
          "number",
          true
        ],
        [
          "wireColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "DeployPath": {
      "props": [
        [
          "pathD",
          "string",
          true
        ],
        [
          "waypoints",
          "{ x: number; y: number; }[]",
          true
        ],
        [
          "accent",
          "string",
          true
        ],
        [
          "duration",
          "number",
          true
        ],
        [
          "id",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "NodeMarker": {
      "props": [
        [
          "x",
          "number",
          true
        ],
        [
          "y",
          "number",
          true
        ],
        [
          "accent",
          "string",
          true
        ],
        [
          "wireColor",
          "string",
          true
        ],
        [
          "duration",
          "number",
          true
        ],
        [
          "waypointCount",
          "number",
          true
        ],
        [
          "icon",
          "NodeIcon",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DeployGlobeSvg": {
      "props": [
        [
          "animationKey",
          "number",
          true
        ],
        [
          "width",
          "number",
          true
        ],
        [
          "height",
          "number",
          true
        ],
        [
          "children",
          "VNodeChild",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DeployGlobeStatusBadge": {
      "props": [
        [
          "statusLabel",
          "string",
          true
        ]
      ],
      "events": [
        [
          "replay",
          "() => void"
        ]
      ],
      "slots": []
    },
    "DemoGlobeVercelControls": {
      "props": [
        [
          "status",
          "DeployStatus",
          true
        ],
        [
          "accent",
          "string",
          true
        ],
        [
          "preset",
          "\\"Dots\\" | \\"Triangles\\" | \\"Infra\\" | \\"Custom\\"",
          true
        ]
      ],
      "events": [
        [
          "statusChange",
          "(s: DeployStatus) => void"
        ],
        [
          "accentChange",
          "(c: string) => void"
        ],
        [
          "presetChange",
          "(p: \\"Dots\\" | \\"Triangles\\" | \\"Infra\\" | \\"Custom\\") => void"
        ]
      ],
      "slots": []
    }
  },
  "illustration-graph": {
    "IllustrationGraph": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "borderColor",
          "string",
          false
        ],
        [
          "cardFill",
          "string",
          false
        ],
        [
          "cardStroke",
          "string",
          false
        ],
        [
          "gridLineColor",
          "string",
          false
        ],
        [
          "primaryLineColor",
          "string",
          false
        ],
        [
          "errorLineColor",
          "string",
          false
        ],
        [
          "errorBadgeColor",
          "string",
          false
        ],
        [
          "errorBadgeTextColor",
          "string",
          false
        ],
        [
          "highlightAreaColor",
          "string",
          false
        ],
        [
          "highlightBorderColor",
          "string",
          false
        ],
        [
          "textColor",
          "string",
          false
        ],
        [
          "mutedTextColor",
          "string",
          false
        ],
        [
          "badgeText",
          "string",
          false
        ],
        [
          "headerText",
          "string",
          false
        ],
        [
          "footerText",
          "string",
          false
        ],
        [
          "yAxisLabels",
          "string[]",
          false
        ],
        [
          "dataPoints",
          "DataPoint[]",
          false
        ],
        [
          "errorRegion",
          "{ start: number; end: number; }",
          false
        ],
        [
          "showHighlightArea",
          "boolean",
          false
        ],
        [
          "customBadgeIcon",
          "VNodeChild",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "customBadgeIcon"
      ]
    },
    "IllustrationGraphDefs": {
      "props": [
        [
          "footerShadowId",
          "string",
          true
        ],
        [
          "chartShadowId",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "IllustrationGraphFooter": {
      "props": [
        [
          "shadowId",
          "string",
          true
        ],
        [
          "cardFill",
          "string",
          true
        ],
        [
          "cardStroke",
          "string",
          true
        ],
        [
          "mutedTextColor",
          "string",
          true
        ],
        [
          "footerText",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "IllustrationGraphChart": {
      "props": [
        [
          "shadowId",
          "string",
          true
        ],
        [
          "cardFill",
          "string",
          true
        ],
        [
          "cardStroke",
          "string",
          true
        ],
        [
          "gridLineColor",
          "string",
          true
        ],
        [
          "errorBadgeColor",
          "string",
          true
        ],
        [
          "errorBadgeTextColor",
          "string",
          true
        ],
        [
          "highlightAreaColor",
          "string",
          true
        ],
        [
          "highlightBorderColor",
          "string",
          true
        ],
        [
          "mutedTextColor",
          "string",
          true
        ],
        [
          "badgeText",
          "string",
          true
        ],
        [
          "headerText",
          "string",
          true
        ],
        [
          "yAxisLabels",
          "string[]",
          true
        ],
        [
          "errorRegion",
          "{ start: number; end: number; }",
          true
        ],
        [
          "showHighlightArea",
          "boolean",
          true
        ],
        [
          "textColor",
          "string",
          true
        ],
        [
          "customBadgeIcon",
          "VNodeChild",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "IllustrationGraphLines": {
      "props": [
        [
          "fullPath",
          "string",
          true
        ],
        [
          "errorPath",
          "string",
          true
        ],
        [
          "primaryLineColor",
          "string",
          true
        ],
        [
          "errorLineColor",
          "string",
          true
        ],
        [
          "showHighlightArea",
          "boolean",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "tabs-illustration-vercel": {
    "GenerateAnything": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "features",
          "GenerateFeature[]",
          false
        ],
        [
          "interval",
          "number",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(id: string) => any"
        ]
      ],
      "slots": []
    }
  },
  "circuit-board": {
    "CircuitBoard": {
      "props": [],
      "events": [],
      "slots": [
        "default",
        "label"
      ]
    }
  },
  "fluid-ai-workloads": {
    "FluidAIWorkloads": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ],
        [
          "cardFill",
          "string",
          false
        ],
        [
          "cardStroke",
          "string",
          false
        ],
        [
          "bubbleFill",
          "string",
          false
        ],
        [
          "bubbleStroke",
          "string",
          false
        ],
        [
          "logoColor",
          "string",
          false
        ],
        [
          "lineColorTop",
          "string",
          false
        ],
        [
          "lineColorUpperMid",
          "string",
          false
        ],
        [
          "lineColorLowerMid",
          "string",
          false
        ],
        [
          "lineColorBottom",
          "string",
          false
        ],
        [
          "connectorLineColor",
          "string",
          false
        ],
        [
          "connectorDotFill",
          "string",
          false
        ],
        [
          "connectorDotStroke",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsDefs": {
      "props": [
        [
          "shadowFilterId",
          "string",
          true
        ],
        [
          "leftCardClipId",
          "string",
          true
        ],
        [
          "centerLogoClipId",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsShadowLayer": {
      "props": [
        [
          "shadowFilterId",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsLeftCard": {
      "props": [
        [
          "leftCardClipId",
          "string",
          true
        ],
        [
          "cardFill",
          "string",
          true
        ],
        [
          "cardStroke",
          "string",
          true
        ],
        [
          "bubbleFill",
          "string",
          true
        ],
        [
          "bubbleStroke",
          "string",
          true
        ],
        [
          "dotColor",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsCenterCard": {
      "props": [
        [
          "cardFill",
          "string",
          true
        ],
        [
          "cardStroke",
          "string",
          true
        ],
        [
          "logoColor",
          "string",
          true
        ],
        [
          "centerLogoClipId",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsBranchLines": {
      "props": [
        [
          "lineColorBottom",
          "string",
          true
        ],
        [
          "lineColorTop",
          "string",
          true
        ],
        [
          "lineColorLowerMid",
          "string",
          true
        ],
        [
          "lineColorUpperMid",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    },
    "FluidAIWorkloadsRightCards": {
      "props": [
        [
          "cardFill",
          "string",
          true
        ],
        [
          "cardStroke",
          "string",
          true
        ],
        [
          "connectorDotFill",
          "string",
          true
        ],
        [
          "connectorDotStroke",
          "string",
          true
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "security-checkpoint": {
    "SecurityCheckpoint": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "subtitle",
          "string",
          false
        ],
        [
          "message",
          "string",
          false
        ],
        [
          "lines",
          "CheckpointLine[]",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SecurityCheckpointBlueLines": {
      "props": [
        [
          "lines",
          "CheckpointLine[]",
          true
        ],
        [
          "mounted",
          "boolean",
          true
        ],
        [
          "cardLeft",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SecurityCheckpointRedLines": {
      "props": [
        [
          "lines",
          "CheckpointLine[]",
          true
        ],
        [
          "mounted",
          "boolean",
          true
        ],
        [
          "cardLeft",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SecurityCheckpointCard": {
      "props": [
        [
          "title",
          "string",
          true
        ],
        [
          "subtitle",
          "string",
          true
        ],
        [
          "message",
          "string",
          true
        ],
        [
          "mounted",
          "boolean",
          true
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SecurityCheckpointDemo": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "subtitle",
          "string",
          false
        ],
        [
          "message",
          "string",
          false
        ],
        [
          "lines",
          "CheckpointLine[]",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "merging-bubbles": {
    "MergingBubbles": {
      "props": [
        [
          "size",
          "\\"md\\" | \\"sm\\" | \\"lg\\" | \\"xs\\"",
          false
        ],
        [
          "startIcon",
          "Component",
          false
        ],
        [
          "endIcon",
          "Component",
          false
        ],
        [
          "showPlus",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "start",
        "end"
      ]
    }
  },
  "globe": {
    "MarketingHeroGlobe": {
      "props": [
        [
          "srTitle",
          "string",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "headingSubtitle",
          "string",
          false
        ],
        [
          "subtitle",
          "string",
          false
        ],
        [
          "orbitPhrase",
          "string",
          false
        ],
        [
          "globeSize",
          "number",
          false
        ],
        [
          "hideEyebrow",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "eyebrow",
        "default"
      ]
    },
    "DefaultShowcaseGlobe": {
      "props": [
        [
          "globeSize",
          "number",
          false
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "orbitPhrase",
          "string",
          false
        ],
        [
          "hideCenterTitle",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "mock-browser-window": {
    "BrowserWindow": {
      "props": [
        [
          "size",
          "\\"md\\" | \\"sm\\" | \\"lg\\" | \\"xl\\"",
          false
        ],
        [
          "showSidebar",
          "boolean",
          false
        ],
        [
          "sidebarPosition",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "headerStyle",
          "\\"minimal\\" | \\"full\\"",
          false
        ],
        [
          "variant",
          "\\"generic\\" | \\"chrome\\" | \\"safari\\"",
          false
        ],
        [
          "theme",
          "\\"dark\\" | \\"light\\" | \\"auto\\"",
          false
        ],
        [
          "url",
          "string",
          false
        ],
        [
          "sidebarItems",
          "SidebarItem[]",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "select",
          "(item: SidebarItem, index: number) => any"
        ]
      ],
      "slots": [
        "actions",
        "sidebar",
        "default"
      ]
    },
    "MockBrowserWindow": {
      "props": [
        [
          "size",
          "\\"md\\" | \\"sm\\" | \\"lg\\" | \\"xl\\"",
          false
        ],
        [
          "showSidebar",
          "boolean",
          false
        ],
        [
          "sidebarPosition",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "headerStyle",
          "\\"minimal\\" | \\"full\\"",
          false
        ],
        [
          "variant",
          "\\"generic\\" | \\"chrome\\" | \\"safari\\"",
          false
        ],
        [
          "theme",
          "\\"dark\\" | \\"light\\" | \\"auto\\"",
          false
        ],
        [
          "url",
          "string",
          false
        ],
        [
          "sidebarItems",
          "SidebarItem[]",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "select",
          "(item: SidebarItem, index: number) => any"
        ]
      ],
      "slots": [
        "actions",
        "sidebar",
        "default"
      ]
    }
  },
  "apple-iphone-17-pro": {
    "IPhone17ProMax": {
      "props": [
        [
          "dynamicIslandSize",
          "DynamicIslandSize",
          false
        ],
        [
          "frameColor",
          "\\"gold\\" | \\"silver\\" | \\"graphite\\" | \\"blue\\"",
          false
        ],
        [
          "showStatusBar",
          "boolean",
          false
        ],
        [
          "showHomeIndicator",
          "boolean",
          false
        ],
        [
          "time",
          "string",
          false
        ],
        [
          "batteryLevel",
          "number",
          false
        ],
        [
          "signalStrength",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "dynamicIslandTap",
          "() => any"
        ],
        [
          "screenTap",
          "() => any"
        ],
        [
          "update:dynamicIslandSize",
          "(size: DynamicIslandSize) => any"
        ]
      ],
      "slots": [
        "default",
        "dynamicIslandContent"
      ],
      "slotProps": {
        "dynamicIslandContent": [
          "size",
          "toggle"
        ]
      }
    },
    "AppleIPhone17Pro": {
      "props": [
        [
          "dynamicIslandSize",
          "DynamicIslandSize",
          false
        ],
        [
          "frameColor",
          "\\"gold\\" | \\"silver\\" | \\"graphite\\" | \\"blue\\"",
          false
        ],
        [
          "showStatusBar",
          "boolean",
          false
        ],
        [
          "showHomeIndicator",
          "boolean",
          false
        ],
        [
          "time",
          "string",
          false
        ],
        [
          "batteryLevel",
          "number",
          false
        ],
        [
          "signalStrength",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "dynamicIslandTap",
          "() => any"
        ],
        [
          "screenTap",
          "() => any"
        ],
        [
          "update:dynamicIslandSize",
          "(size: DynamicIslandSize) => any"
        ]
      ],
      "slots": [
        "default",
        "dynamicIslandContent"
      ],
      "slotProps": {
        "dynamicIslandContent": [
          "size",
          "toggle"
        ]
      }
    }
  },
  "apple-keyboard": {
    "AppleKeyboard": {
      "props": [
        [
          "disabled",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "press",
          "(key: string) => any"
        ]
      ],
      "slots": []
    }
  },
  "apple-watch-ultra": {
    "AppleWatchUltra": {
      "props": [
        [
          "time",
          "string",
          false
        ],
        [
          "date",
          "string",
          false
        ],
        [
          "bandColor",
          "string",
          false
        ]
      ],
      "events": [
        [
          "rotate",
          "(degrees: number) => any"
        ],
        [
          "action",
          "() => any"
        ],
        [
          "complication",
          "(name: string) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "mac-screen": {
    "MacScreen": {
      "props": [
        [
          "gifUrl",
          "string",
          false
        ],
        [
          "alt",
          "string",
          false
        ],
        [
          "frameSrc",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "apple-pro-display-xdr": {
    "AppleProDisplayXDR": {
      "props": [
        [
          "initialMode",
          "StudioScreenMode",
          false
        ],
        [
          "screenContent",
          "Component",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "modeChange",
          "(mode: StudioScreenMode) => any"
        ],
        [
          "app",
          "(name: string) => any"
        ]
      ],
      "slots": [
        "screenContent",
        "default"
      ]
    }
  },
  "three-d-carousel": {
    "ThreeDPhotoCarousel": {
      "props": [
        [
          "cards",
          "string[]",
          false
        ],
        [
          "images",
          "string[]",
          false
        ],
        [
          "labels",
          "string[]",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(index: number) => any"
        ],
        [
          "select",
          "(url: string, index: number) => any"
        ]
      ],
      "slots": []
    },
    "ThreeDCarousel": {
      "props": [
        [
          "cards",
          "string[]",
          false
        ],
        [
          "images",
          "string[]",
          false
        ],
        [
          "labels",
          "string[]",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(index: number) => any"
        ],
        [
          "select",
          "(url: string, index: number) => any"
        ]
      ],
      "slots": []
    }
  },
  "hover-video-player": {
    "HoverVideoPlayer": {
      "props": [
        [
          "videoSrc",
          "string",
          true
        ],
        [
          "thumbnailSrc",
          "string",
          false
        ],
        [
          "playbackStartDelay",
          "number",
          false
        ],
        [
          "restartOnPaused",
          "boolean",
          false
        ],
        [
          "unloadVideoOnPaused",
          "boolean",
          false
        ],
        [
          "playbackRangeStart",
          "number",
          false
        ],
        [
          "playbackRangeEnd",
          "number",
          false
        ],
        [
          "muted",
          "boolean",
          false
        ],
        [
          "loop",
          "boolean",
          false
        ],
        [
          "preload",
          "\\"none\\" | \\"auto\\" | \\"metadata\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "enableControls",
          "boolean",
          false
        ],
        [
          "cropTop",
          "number",
          false
        ],
        [
          "cropBottom",
          "number",
          false
        ],
        [
          "isVimeo",
          "boolean",
          false
        ],
        [
          "hoverOverlay",
          "string",
          false
        ],
        [
          "pausedOverlay",
          "string",
          false
        ],
        [
          "loadingOverlay",
          "string",
          false
        ]
      ],
      "events": [
        [
          "error",
          "(error: unknown) => any"
        ],
        [
          "pause",
          "() => any"
        ],
        [
          "play",
          "() => any"
        ],
        [
          "progress",
          "(percent: number) => any"
        ],
        [
          "hoverStart",
          "() => any"
        ],
        [
          "hoverEnd",
          "() => any"
        ]
      ],
      "slots": [
        "pausedOverlay",
        "hoverOverlay",
        "loadingOverlay",
        "default"
      ],
      "slotProps": {
        "default": [
          "state"
        ]
      }
    },
    "HoverVideoPlayerControls": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isPlaying",
          "isHovering",
          "isLoading",
          "progress",
          "volume",
          "muted",
          "isPiP",
          "isMobile",
          "controlsVisible",
          "videoRef",
          "thumbnailSrc",
          "cropTop",
          "cropBottom",
          "canPiP",
          "togglePlay",
          "toggleMute",
          "togglePiP",
          "setVolume",
          "setProgress",
          "seekProgress",
          "setSeekProgressHandler",
          "setVideoLoading",
          "setVideoPlaying"
        ]
      }
    },
    "HoverVideoPlayerHoverOverlay": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isPlaying",
          "isHovering",
          "isLoading",
          "progress",
          "volume",
          "muted",
          "isPiP",
          "isMobile",
          "controlsVisible",
          "videoRef",
          "thumbnailSrc",
          "cropTop",
          "cropBottom",
          "canPiP",
          "togglePlay",
          "toggleMute",
          "togglePiP",
          "setVolume",
          "setProgress",
          "seekProgress",
          "setSeekProgressHandler",
          "setVideoLoading",
          "setVideoPlaying"
        ]
      }
    },
    "HoverVideoPlayerPausedOverlay": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isPlaying",
          "isHovering",
          "isLoading",
          "progress",
          "volume",
          "muted",
          "isPiP",
          "isMobile",
          "controlsVisible",
          "videoRef",
          "thumbnailSrc",
          "cropTop",
          "cropBottom",
          "canPiP",
          "togglePlay",
          "toggleMute",
          "togglePiP",
          "setVolume",
          "setProgress",
          "seekProgress",
          "setSeekProgressHandler",
          "setVideoLoading",
          "setVideoPlaying"
        ]
      }
    },
    "HoverVideoPlayerLoadingOverlay": {
      "props": [],
      "events": [],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "isPlaying",
          "isHovering",
          "isLoading",
          "progress",
          "volume",
          "muted",
          "isPiP",
          "isMobile",
          "controlsVisible",
          "videoRef",
          "thumbnailSrc",
          "cropTop",
          "cropBottom",
          "canPiP",
          "togglePlay",
          "toggleMute",
          "togglePiP",
          "setVolume",
          "setProgress",
          "seekProgress",
          "setSeekProgressHandler",
          "setVideoLoading",
          "setVideoPlaying"
        ]
      }
    },
    "HoverVideoPaddingWrapper": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "youtube-video-player": {
    "YouTubePlayer": {
      "props": [
        [
          "videoId",
          "string",
          true
        ],
        [
          "title",
          "string",
          false
        ],
        [
          "defaultExpanded",
          "boolean",
          false
        ],
        [
          "customThumbnail",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "containerClassName",
          "string",
          false
        ],
        [
          "expandedClassName",
          "string",
          false
        ],
        [
          "thumbnailClassName",
          "string",
          false
        ],
        [
          "thumbnailImageClassName",
          "string",
          false
        ],
        [
          "playButtonClassName",
          "string",
          false
        ],
        [
          "playIconClassName",
          "string",
          false
        ],
        [
          "titleClassName",
          "string",
          false
        ],
        [
          "controlsClassName",
          "string",
          false
        ],
        [
          "expandButtonClassName",
          "string",
          false
        ],
        [
          "backdropClassName",
          "string",
          false
        ],
        [
          "playerClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "play",
          "(id: string) => any"
        ],
        [
          "expandChange",
          "(expanded: boolean) => any"
        ],
        [
          "invalidId",
          "(id: string) => any"
        ]
      ],
      "slots": [
        "player"
      ],
      "slotProps": {
        "player": [
          "videoId",
          "url",
          "expanded"
        ]
      }
    },
    "YouTubePlayerControls": {
      "props": [
        [
          "playing",
          "boolean",
          false
        ],
        [
          "isHovered",
          "boolean",
          false
        ],
        [
          "expanded",
          "boolean",
          false
        ],
        [
          "videoId",
          "string",
          false
        ],
        [
          "controlsClassName",
          "string",
          false
        ],
        [
          "expandButtonClassName",
          "string",
          false
        ]
      ],
      "events": [
        [
          "toggleExpand",
          "(...args: any[]) => any"
        ]
      ],
      "slots": []
    }
  },
  "loading-carousel": {
    "LoadingCarousel": {
      "props": [
        [
          "tips",
          "Tip[]",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "autoplayInterval",
          "number",
          false
        ],
        [
          "showNavigation",
          "boolean",
          false
        ],
        [
          "showIndicators",
          "boolean",
          false
        ],
        [
          "showProgress",
          "boolean",
          false
        ],
        [
          "aspectRatio",
          "\\"video\\" | \\"square\\" | \\"wide\\"",
          false
        ],
        [
          "textPosition",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "backgroundTips",
          "boolean",
          false
        ],
        [
          "backgroundGradient",
          "boolean",
          false
        ],
        [
          "shuffleTips",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "tipChange",
          "(index: number) => any"
        ]
      ],
      "slots": [
        "default",
        "empty"
      ],
      "slotProps": {
        "default": [
          "tip",
          "index"
        ]
      }
    }
  },
  "grid-beam": {
    "GridBeam": {
      "props": [
        [
          "rows",
          "number",
          false
        ],
        [
          "cols",
          "number",
          false
        ],
        [
          "colorVariant",
          "\\"colorful\\" | \\"mono\\" | \\"ocean\\" | \\"sunset\\"",
          false
        ],
        [
          "theme",
          "GridBeamThemeProp",
          false
        ],
        [
          "active",
          "boolean",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "strength",
          "number",
          false
        ],
        [
          "breathe",
          "boolean",
          false
        ],
        [
          "borderRadius",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "dividerStroke",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "GridBeamCanvas": {
      "props": [
        [
          "borderRadius",
          "number",
          false
        ],
        [
          "canvasRef",
          "((el: HTMLCanvasElement | null) => void)",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GridBeamDividers": {
      "props": [
        [
          "cols",
          "number",
          false
        ],
        [
          "rows",
          "number",
          false
        ],
        [
          "dividerStroke",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GridBeamContent": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "bg-animated-fractal-dot-grid": {
    "FractalDotGrid": {
      "props": [
        [
          "dotSize",
          "number",
          false
        ],
        [
          "dotSpacing",
          "number",
          false
        ],
        [
          "dotOpacity",
          "number",
          false
        ],
        [
          "gradientAnimationDuration",
          "number",
          false
        ],
        [
          "mouseTrackingStiffness",
          "number",
          false
        ],
        [
          "mouseTrackingDamping",
          "number",
          false
        ],
        [
          "waveIntensity",
          "number",
          false
        ],
        [
          "waveRadius",
          "number",
          false
        ],
        [
          "gradients",
          "GradientType[]",
          false
        ],
        [
          "dotColor",
          "string",
          false
        ],
        [
          "glowColor",
          "string",
          false
        ],
        [
          "enableNoise",
          "boolean",
          false
        ],
        [
          "noiseOpacity",
          "number",
          false
        ],
        [
          "enableMouseGlow",
          "boolean",
          false
        ],
        [
          "initialPerformance",
          "\\"medium\\" | \\"low\\" | \\"high\\"",
          false
        ],
        [
          "enableGradient",
          "boolean",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "canvas-fractal-grid": {
    "CanvasFractalGrid": {
      "props": [
        [
          "dotSize",
          "number",
          false
        ],
        [
          "dotSpacing",
          "number",
          false
        ],
        [
          "dotOpacity",
          "number",
          false
        ],
        [
          "gradientAnimationDuration",
          "number",
          false
        ],
        [
          "mouseTrackingStiffness",
          "number",
          false
        ],
        [
          "mouseTrackingDamping",
          "number",
          false
        ],
        [
          "waveIntensity",
          "number",
          false
        ],
        [
          "waveRadius",
          "number",
          false
        ],
        [
          "gradients",
          "GradientType[]",
          false
        ],
        [
          "dotColor",
          "string",
          false
        ],
        [
          "glowColor",
          "string",
          false
        ],
        [
          "enableNoise",
          "boolean",
          false
        ],
        [
          "noiseOpacity",
          "number",
          false
        ],
        [
          "enableMouseGlow",
          "boolean",
          false
        ],
        [
          "initialPerformance",
          "\\"medium\\" | \\"low\\" | \\"high\\"",
          false
        ],
        [
          "enableGradient",
          "boolean",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "stripe-bg-guides": {
    "StripeBgGuides": {
      "props": [
        [
          "columnCount",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "solidLines",
          "number[]",
          false
        ],
        [
          "animated",
          "boolean",
          false
        ],
        [
          "animationDuration",
          "number",
          false
        ],
        [
          "animationDelay",
          "number",
          false
        ],
        [
          "glowColor",
          "string",
          false
        ],
        [
          "glowSize",
          "string",
          false
        ],
        [
          "glowOpacity",
          "number",
          false
        ],
        [
          "randomize",
          "boolean",
          false
        ],
        [
          "randomInterval",
          "number",
          false
        ],
        [
          "direction",
          "\\"both\\" | \\"random\\" | \\"top-to-bottom\\" | \\"bottom-to-top\\"",
          false
        ],
        [
          "easing",
          "\\"spring\\" | \\"easeInOut\\" | \\"easeIn\\" | \\"easeOut\\" | \\"linear\\"",
          false
        ],
        [
          "responsive",
          "boolean",
          false
        ],
        [
          "minColumnWidth",
          "string",
          false
        ],
        [
          "maxActiveColumns",
          "number",
          false
        ],
        [
          "darkMode",
          "boolean",
          false
        ],
        [
          "contained",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "shader-lens-blur": {
    "ShaderLensBlur": {
      "props": [
        [
          "config",
          "Partial<ShaderConfig>",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "darkMode",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "svg-shapes": {
    "FlowerOfLifeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "EllipseShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SemicircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RightTriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "KiteShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PennantShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RoundedSquareShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RoundedTriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SquircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GothicArchPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "QuarterCircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SingleBracketShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ArrowPentagonShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "VesicaPiscisSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SeedOfLifeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "MetatronsCubeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SriYantraSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TetrahedronWireshapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CubeWireshapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OctahedronWireshapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "IcosahedronWireshapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DodecahedronWireshapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "GoldenSpiralSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TorusTubeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "svg-shapes-animated": {
    "AnimatedSeedOfLifeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedTriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedCircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedEllipseShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedSemicircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedRightTriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedKiteShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedPennantShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedRoundedSquareShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedRoundedTriangleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedSquircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedGothicArchPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedQuarterCircleShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedArrowPentagonShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DiamondShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TrapezoidShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OctagonShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ParallelogramShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RibbonBannerShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "HourglassBowtiePanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ScallopedTopPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "RoundedRectCornerBiteShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DoubleNotchTechShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OgeeOnionDomePanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ChevronShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CrossShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PillShapeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "InvertedArchPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedVesicaPiscisSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedFlowerOfLifeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedMetatronsCubeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedSriYantraSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TetrahedronWireframeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CubeWireframeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "OctahedronWireframeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "IcosahedronWireframeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DodecahedronWireframeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedGoldenSpiralSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AnimatedTorusTubeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "svg-bands": {
    "CastleWallBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "BandShape": {
      "props": [
        [
          "path",
          "string",
          true
        ],
        [
          "viewBox",
          "string",
          true
        ],
        [
          "flip",
          "\\"none\\" | \\"vertical\\" | \\"horizontal\\" | \\"both\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "title",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "FlatSingleAngleBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SymmetricVBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "NotchedTopBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ZigzagSawtoothBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "teeth",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CenterTabBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DiagonalSlashBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ArrowChevronBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "StaircaseBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SteppedLeftSteepRightBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SteppedInsetFrameSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "AngledCornerPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DualSideNotchFrameSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TopBandSteepRightSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TopBandSteepBothSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TopBandSteepLeftSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "BottomBandSteepRightSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "WavyBottomEdgeSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "CenterTabTopBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TallAngledHeroPanelSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PyramidStepBandSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "PyramidStepBandLotsOfStepsSvg": {
      "props": [
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "texture-overlay": {
    "TextureOverlay": {
      "props": [
        [
          "texture",
          "TextureType",
          true
        ],
        [
          "opacity",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "distorted-glass": {
    "DistortedGlass": {
      "props": [
        [
          "className",
          "string",
          false
        ],
        [
          "frequency",
          "number",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "opacity",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "bg-image-texture": {
    "BackgroundImageTexture": {
      "props": [
        [
          "variant",
          "TextureVariant",
          false
        ],
        [
          "opacity",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "edge-blur": {
    "EdgeBlur": {
      "props": [
        [
          "height",
          "number",
          false
        ],
        [
          "position",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "contained",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "TopBlur": {
      "props": [
        [
          "height",
          "number",
          false
        ],
        [
          "position",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "contained",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "BottomBlur": {
      "props": [
        [
          "height",
          "number",
          false
        ],
        [
          "position",
          "\\"top\\" | \\"bottom\\"",
          false
        ],
        [
          "contained",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "dither-image": {
    "DitherImage": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DitherImageFrame": {
      "props": [
        [
          "size",
          "DitherSize",
          false
        ],
        [
          "rounded",
          "string | boolean",
          false
        ],
        [
          "invertOnDark",
          "boolean",
          false
        ],
        [
          "opacity",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "brightness",
          "number",
          false
        ],
        [
          "blur",
          "string | number",
          false
        ],
        [
          "aspectRatio",
          "string | number",
          false
        ],
        [
          "grayscale",
          "number",
          false
        ],
        [
          "contrast",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DitherImageReveal": {
      "props": [
        [
          "size",
          "string | number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "DitherImageContent": {
      "props": [
        [
          "src",
          "string",
          true
        ],
        [
          "fill",
          "boolean",
          false
        ],
        [
          "alt",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DitherImageOverlay": {
      "props": [
        [
          "src",
          "string",
          true
        ],
        [
          "fill",
          "boolean",
          false
        ],
        [
          "direction",
          "DitherRevealDirection",
          false
        ],
        [
          "from",
          "number",
          false
        ],
        [
          "to",
          "number",
          false
        ],
        [
          "alt",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "maskClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "DitherImageCaption": {
      "props": [
        [
          "as",
          "string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "fluted-glass": {
    "FlutedGlass": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "image",
          "string | HTMLImageElement",
          false
        ],
        [
          "colorBack",
          "string",
          false
        ],
        [
          "colorShadow",
          "string",
          false
        ],
        [
          "colorHighlight",
          "string",
          false
        ],
        [
          "size",
          "number",
          false
        ],
        [
          "shadows",
          "number",
          false
        ],
        [
          "highlights",
          "number",
          false
        ],
        [
          "shape",
          "\\"pattern\\" | \\"wave\\" | \\"lines\\" | \\"linesIrregular\\" | \\"zigzag\\"",
          false
        ],
        [
          "angle",
          "number",
          false
        ],
        [
          "distortionShape",
          "\\"flat\\" | \\"contour\\" | \\"prism\\" | \\"lens\\" | \\"cascade\\"",
          false
        ],
        [
          "distortion",
          "number",
          false
        ],
        [
          "shift",
          "number",
          false
        ],
        [
          "stretch",
          "number",
          false
        ],
        [
          "blur",
          "number",
          false
        ],
        [
          "edges",
          "number",
          false
        ],
        [
          "grainMixer",
          "number",
          false
        ],
        [
          "grainOverlay",
          "number",
          false
        ],
        [
          "fit",
          "\\"none\\" | \\"contain\\" | \\"cover\\"",
          false
        ],
        [
          "scale",
          "number",
          false
        ],
        [
          "rotation",
          "number",
          false
        ],
        [
          "originX",
          "number",
          false
        ],
        [
          "originY",
          "number",
          false
        ],
        [
          "offsetX",
          "number",
          false
        ],
        [
          "offsetY",
          "number",
          false
        ],
        [
          "worldWidth",
          "number",
          false
        ],
        [
          "worldHeight",
          "number",
          false
        ],
        [
          "margin",
          "number",
          false
        ],
        [
          "marginLeft",
          "number",
          false
        ],
        [
          "marginRight",
          "number",
          false
        ],
        [
          "marginTop",
          "number",
          false
        ],
        [
          "marginBottom",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "maxPixelCount",
          "number",
          false
        ]
      ],
      "events": [
        [
          "error",
          "(reason: unknown) => any"
        ],
        [
          "load",
          "() => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "text-animate": {
    "TextAnimate": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "type",
          "AnimationType",
          false
        ],
        [
          "delay",
          "number",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "as",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "typewriter": {
    "Typewriter": {
      "props": [
        [
          "delay",
          "number",
          false
        ],
        [
          "texts",
          "string[]",
          false
        ],
        [
          "baseText",
          "string",
          false
        ],
        [
          "duration",
          "number",
          false
        ],
        [
          "hold",
          "number",
          false
        ],
        [
          "loop",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "change",
          "(index: number) => any"
        ],
        [
          "complete",
          "() => any"
        ]
      ],
      "slots": []
    }
  },
  "rolling-number": {
    "RollingNumber": {
      "props": [
        [
          "value",
          "number",
          true
        ],
        [
          "mass",
          "number",
          false
        ],
        [
          "stiffness",
          "number",
          false
        ],
        [
          "damping",
          "number",
          false
        ],
        [
          "precision",
          "number",
          false
        ],
        [
          "format",
          "((value: number) => string)",
          false
        ],
        [
          "locale",
          "string",
          false
        ]
      ],
      "events": [
        [
          "animationStart",
          "() => any"
        ],
        [
          "animationComplete",
          "() => any"
        ]
      ],
      "slots": []
    }
  },
  "pixel-heading-character": {
    "PixelHeadingCharacter": {
      "props": [
        [
          "mode",
          "PixelHeadingMode",
          false
        ],
        [
          "as",
          "\\"h2\\" | \\"h3\\" | \\"h1\\" | \\"h4\\" | \\"h5\\" | \\"h6\\"",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ],
        [
          "showLabel",
          "boolean",
          false
        ],
        [
          "disableCycling",
          "boolean",
          false
        ],
        [
          "disableHover",
          "boolean",
          false
        ],
        [
          "cycleInterval",
          "number",
          false
        ],
        [
          "defaultFontIndex",
          "number",
          false
        ],
        [
          "staggerDelay",
          "number",
          false
        ],
        [
          "prefixFont",
          "\\"none\\" | \\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "text",
          "string",
          false
        ],
        [
          "prefix",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "initialFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "hoverFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "isolate",
          "Record<string, string>",
          false
        ]
      ],
      "events": [
        [
          "fontIndexChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "PixelHeading": {
      "props": [
        [
          "mode",
          "PixelHeadingMode",
          false
        ],
        [
          "as",
          "\\"h2\\" | \\"h3\\" | \\"h1\\" | \\"h4\\" | \\"h5\\" | \\"h6\\"",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ],
        [
          "showLabel",
          "boolean",
          false
        ],
        [
          "disableCycling",
          "boolean",
          false
        ],
        [
          "disableHover",
          "boolean",
          false
        ],
        [
          "cycleInterval",
          "number",
          false
        ],
        [
          "defaultFontIndex",
          "number",
          false
        ],
        [
          "staggerDelay",
          "number",
          false
        ],
        [
          "prefixFont",
          "\\"none\\" | \\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "text",
          "string",
          false
        ],
        [
          "prefix",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "initialFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "hoverFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "isolate",
          "Record<string, string>",
          false
        ]
      ],
      "events": [
        [
          "fontIndexChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "pixel-heading-word": {
    "PixelHeadingWord": {
      "props": [
        [
          "mode",
          "PixelHeadingMode",
          false
        ],
        [
          "as",
          "\\"h2\\" | \\"h3\\" | \\"h1\\" | \\"h4\\" | \\"h5\\" | \\"h6\\"",
          false
        ],
        [
          "autoPlay",
          "boolean",
          false
        ],
        [
          "showLabel",
          "boolean",
          false
        ],
        [
          "disableCycling",
          "boolean",
          false
        ],
        [
          "disableHover",
          "boolean",
          false
        ],
        [
          "cycleInterval",
          "number",
          false
        ],
        [
          "defaultFontIndex",
          "number",
          false
        ],
        [
          "staggerDelay",
          "number",
          false
        ],
        [
          "prefixFont",
          "\\"none\\" | \\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "text",
          "string",
          false
        ],
        [
          "prefix",
          "string",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "initialFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "hoverFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "isolate",
          "Record<string, string>",
          false
        ]
      ],
      "events": [
        [
          "fontIndexChange",
          "(...args: any[]) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "pixel-paragraph-words": {
    "PixelParagraph": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "as",
          "\\"div\\" | \\"p\\" | \\"span\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "pixelWords",
          "string[]",
          false
        ],
        [
          "plainWords",
          "string[]",
          false
        ],
        [
          "pixelFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "font",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "plainFont",
          "\\"mono\\" | \\"sans\\"",
          false
        ],
        [
          "pixelWordClassName",
          "string",
          false
        ],
        [
          "plainWordClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "pixel-paragraph-words-inverse": {
    "PixelParagraphInverse": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "as",
          "\\"div\\" | \\"p\\" | \\"span\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "pixelWords",
          "string[]",
          false
        ],
        [
          "plainWords",
          "string[]",
          false
        ],
        [
          "pixelFont",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "font",
          "\\"line\\" | \\"circle\\" | \\"triangle\\" | \\"square\\" | \\"grid\\"",
          false
        ],
        [
          "plainFont",
          "\\"mono\\" | \\"sans\\"",
          false
        ],
        [
          "pixelWordClassName",
          "string",
          false
        ],
        [
          "plainWordClassName",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "text-gif": {
    "TextGif": {
      "props": [
        [
          "gifUrl",
          "string",
          true
        ],
        [
          "text",
          "string",
          true
        ],
        [
          "size",
          "Size",
          false
        ],
        [
          "weight",
          "Weight",
          false
        ],
        [
          "font",
          "\\"default\\" | \\"mono\\" | \\"serif\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "fallbackColor",
          "string",
          false
        ],
        [
          "transitionDuration",
          "number",
          false
        ]
      ],
      "events": [
        [
          "error",
          "() => any"
        ],
        [
          "load",
          "() => any"
        ]
      ],
      "slots": []
    }
  },
  "gradient-heading": {
    "GradientHeading": {
      "props": [
        [
          "size",
          "Size",
          false
        ],
        [
          "weight",
          "Weight",
          false
        ],
        [
          "variant",
          "Variant",
          false
        ],
        [
          "as",
          "string",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "neumorph-eyebrow": {
    "NeumorphEyebrow": {
      "props": [
        [
          "intent",
          "\\"default\\" | \\"secondary\\" | \\"primary\\"",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "lightboard": {
    "LightBoard": {
      "props": [
        [
          "text",
          "string",
          true
        ],
        [
          "gap",
          "number",
          false
        ],
        [
          "lightSize",
          "number",
          false
        ],
        [
          "rows",
          "number",
          false
        ],
        [
          "font",
          "\\"default\\" | \\"7segment\\"",
          false
        ],
        [
          "updateInterval",
          "number",
          false
        ],
        [
          "colors",
          "Partial<LightBoardColors>",
          false
        ],
        [
          "controlledDrawState",
          "PatternCell",
          false
        ],
        [
          "disableDrawing",
          "boolean",
          false
        ],
        [
          "controlledHoverState",
          "boolean",
          false
        ],
        [
          "paused",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:paused",
          "(paused: boolean) => any"
        ],
        [
          "drawStateChange",
          "(state: PatternCell) => any"
        ],
        [
          "hoverStateChange",
          "(hovered: boolean) => any"
        ],
        [
          "update:controlledHoverState",
          "(value: boolean) => any"
        ],
        [
          "update:controlledDrawState",
          "(value: PatternCell) => any"
        ],
        [
          "draw",
          "(row: number, column: number, state: PatternCell) => any"
        ],
        [
          "textRendered",
          "() => any"
        ]
      ],
      "slots": []
    }
  },
  "squiggle-arrow": {
    "SquigglyArrow": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "strokeWidth",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "direction",
          "\\"right\\" | \\"left\\" | \\"down\\" | \\"up\\"",
          false
        ],
        [
          "variant",
          "\\"wavy\\" | \\"bouncy\\" | \\"smooth\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SquiggleArrow": {
      "props": [
        [
          "width",
          "number",
          false
        ],
        [
          "height",
          "number",
          false
        ],
        [
          "strokeWidth",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ],
        [
          "direction",
          "\\"right\\" | \\"left\\" | \\"down\\" | \\"up\\"",
          false
        ],
        [
          "variant",
          "\\"wavy\\" | \\"bouncy\\" | \\"smooth\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "bg-animated-gradient": {
    "GradientAnimation": {
      "props": [
        [
          "gradients",
          "GradientType[]",
          false
        ],
        [
          "animationDuration",
          "number",
          false
        ],
        [
          "className",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    }
  },
  "base-select": {
    "BaseSelect": {
      "props": [
        [
          "modelValue",
          "string",
          false
        ],
        [
          "value",
          "string",
          false
        ],
        [
          "defaultValue",
          "string",
          false
        ],
        [
          "items",
          "{ value: string; label: string; disabled?: boolean; }[]",
          false
        ],
        [
          "placeholder",
          "string",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "name",
          "string",
          false
        ],
        [
          "required",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(v: string) => any"
        ],
        [
          "update:value",
          "(v: string) => any"
        ],
        [
          "openChange",
          "(open: boolean) => any"
        ],
        [
          "valueChange",
          "(v: string) => any"
        ]
      ],
      "slots": [
        "default",
        "item"
      ],
      "slotProps": {
        "default": [
          "value"
        ],
        "item": [
          "item"
        ]
      }
    },
    "Select": {
      "props": [
        [
          "open",
          "boolean",
          false
        ],
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "defaultValue",
          "T | T[]",
          false
        ],
        [
          "modelValue",
          "T | T[]",
          false
        ],
        [
          "nullableValue",
          "string",
          false
        ],
        [
          "by",
          "string | ((a: T, b: T) => boolean)",
          false
        ],
        [
          "dir",
          "Direction",
          false
        ],
        [
          "multiple",
          "boolean",
          false
        ],
        [
          "autocomplete",
          "string",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "name",
          "string",
          false
        ],
        [
          "required",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:modelValue",
          "(value: T) => any"
        ],
        [
          "update:open",
          "(value: boolean) => any"
        ]
      ],
      "slots": []
    },
    "SelectGroup": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SelectSeparator": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SelectLabel": {
      "props": [
        [
          "for",
          "string",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SelectItem": {
      "props": [
        [
          "value",
          "string",
          true
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "label",
          "string",
          false
        ],
        [
          "index",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SelectContent": {
      "props": [
        [
          "alignItemWithTrigger",
          "boolean",
          false
        ],
        [
          "side",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "sideOffset",
          "number",
          false
        ],
        [
          "align",
          "\\"end\\" | \\"start\\" | \\"center\\"",
          false
        ],
        [
          "alignOffset",
          "number",
          false
        ],
        [
          "position",
          "\\"popper\\" | \\"item-aligned\\"",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SelectTrigger": {
      "props": [
        [
          "size",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "trailing"
      ]
    },
    "SelectValue": {
      "props": [
        [
          "placeholder",
          "string",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "SelectScrollDownButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "SelectScrollUpButton": {
      "props": [
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "base-tooltip": {
    "BaseTooltip": {
      "props": [
        [
          "text",
          "string",
          false
        ],
        [
          "delayDuration",
          "number",
          false
        ],
        [
          "side",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "sideOffset",
          "number",
          false
        ],
        [
          "align",
          "\\"end\\" | \\"start\\" | \\"center\\"",
          false
        ],
        [
          "alignOffset",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default",
        "content"
      ]
    },
    "TooltipProvider": {
      "props": [
        [
          "delayDuration",
          "number",
          false
        ],
        [
          "skipDelayDuration",
          "number",
          false
        ],
        [
          "disableHoverableContent",
          "boolean",
          false
        ],
        [
          "disableClosingTrigger",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "ignoreNonKeyboardFocus",
          "boolean",
          false
        ],
        [
          "content",
          "TooltipContentProps",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "Tooltip": {
      "props": [
        [
          "defaultOpen",
          "boolean",
          false
        ],
        [
          "open",
          "boolean",
          false
        ],
        [
          "delayDuration",
          "number",
          false
        ],
        [
          "disableHoverableContent",
          "boolean",
          false
        ],
        [
          "disableClosingTrigger",
          "boolean",
          false
        ],
        [
          "disabled",
          "boolean",
          false
        ],
        [
          "ignoreNonKeyboardFocus",
          "boolean",
          false
        ]
      ],
      "events": [
        [
          "update:open",
          "(value: boolean) => any"
        ]
      ],
      "slots": [
        "default"
      ],
      "slotProps": {
        "default": [
          "open"
        ]
      }
    },
    "TooltipTrigger": {
      "props": [
        [
          "reference",
          "ReferenceElement",
          false
        ],
        [
          "asChild",
          "boolean",
          false
        ],
        [
          "as",
          "Component | AsTag",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    },
    "TooltipContent": {
      "props": [
        [
          "side",
          "\\"top\\" | \\"bottom\\" | \\"right\\" | \\"left\\"",
          false
        ],
        [
          "sideOffset",
          "number",
          false
        ],
        [
          "align",
          "\\"end\\" | \\"start\\" | \\"center\\"",
          false
        ],
        [
          "alignOffset",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "glow-button": {
    "EnhancedGlowingButton": {
      "props": [
        [
          "href",
          "string",
          false
        ],
        [
          "text",
          "string",
          false
        ],
        [
          "glowColor",
          "string",
          false
        ],
        [
          "textColor",
          "string",
          false
        ],
        [
          "backgroundColor",
          "string",
          false
        ]
      ],
      "events": [
        [
          "click",
          "(event: MouseEvent) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  },
  "type-animate": {
    "AnimatedContainer": {
      "props": [
        [
          "texts",
          "string[]",
          false
        ],
        [
          "baseText",
          "string",
          false
        ],
        [
          "delay",
          "number",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "shader-shape-lens-blur": {
    "ImprovedShaderAnimation": {
      "props": [
        [
          "initialConfig",
          "Partial<ShaderConfig>",
          false
        ]
      ],
      "events": [],
      "slots": []
    },
    "ShaderAnimation": {
      "props": [
        [
          "config",
          "ShaderConfig",
          true
        ],
        [
          "mode",
          "\\"theme\\" | \\"plain\\"",
          false
        ],
        [
          "darkMode",
          "boolean",
          false
        ]
      ],
      "events": [],
      "slots": [
        "default"
      ]
    }
  },
  "authentication-01": {
    "LoginForm": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "submitLabel",
          "string",
          false
        ],
        [
          "busy",
          "boolean",
          false
        ],
        [
          "error",
          "string",
          false
        ]
      ],
      "events": [
        [
          "submit",
          "(fields: { email: string; password: string; }) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    },
    "Authentication01": {
      "props": [
        [
          "title",
          "string",
          false
        ],
        [
          "description",
          "string",
          false
        ],
        [
          "submitLabel",
          "string",
          false
        ],
        [
          "busy",
          "boolean",
          false
        ],
        [
          "error",
          "string",
          false
        ]
      ],
      "events": [
        [
          "submit",
          "(fields: { email: string; password: string; }) => any"
        ]
      ],
      "slots": [
        "default"
      ]
    }
  }
}
`),O=o(m({__name:`Reference`,props:{item:{}},setup(o){let m=D[o.item.id]??{},O=Object.keys(m),k=p(O[0]),t=d(()=>m[k.value]);return(d,o)=>t.value?(_(),u(`details`,v,[e(`summary`,null,[e(`span`,null,[o[1]||=l(`API `,-1),e(`small`,null,f(h(a)(`属性、事件与插槽`,`Props, events and slots`)),1)]),c(h(A),{size:17})]),e(`div`,y,[h(O).length>1?(_(),u(`label`,b,[l(f(h(a)(`组件`,`Component`))+` `,1),s(e(`select`,{"onUpdate:modelValue":o[0]||=e=>k.value=e},[(_(!0),u(i,null,n(h(O),e=>(_(),u(`option`,{key:e},f(e),1))),128))],512),[[r,k.value]])])):(_(),u(`code`,x,f(k.value),1)),t.value.props.length?(_(),u(i,{key:2},[e(`h3`,null,f(h(a)(`属性`,`Props`)),1),e(`dl`,null,[(_(!0),u(i,null,n(t.value.props,([A,n,r])=>(_(),u(`div`,{key:A},[e(`dt`,null,[e(`code`,null,f(A),1),r?(_(),u(`small`,S,f(h(a)(`必填`,`required`)),1)):g(``,!0)]),e(`dd`,null,[e(`code`,null,f(n),1)])]))),128))])],64)):g(``,!0),t.value.events.length?(_(),u(i,{key:3},[e(`h3`,null,f(h(a)(`事件`,`Events`)),1),e(`dl`,null,[(_(!0),u(i,null,n(t.value.events,([A,n])=>(_(),u(`div`,{key:A},[e(`dt`,null,[e(`code`,null,`@`+f(A),1)]),e(`dd`,null,[e(`code`,null,f(n.replace(/ => any$/,` => void`).replace(`(...args: any[]) => void`,`(…)`)),1)])]))),128))])],64)):g(``,!0),t.value.slots.length?(_(),u(i,{key:4},[e(`h3`,null,f(h(a)(`插槽`,`Slots`)),1),t.value.slotProps?(_(),u(`dl`,C,[(_(!0),u(i,null,n(t.value.slots,A=>(_(),u(`div`,{key:A},[e(`dt`,null,[e(`code`,null,`#`+f(A),1)]),e(`dd`,null,[t.value.slotProps[A]?(_(),u(`code`,w,f(`{ `+t.value.slotProps[A].join(`, `)+` }`),1)):(_(),u(`span`,T,`—`))])]))),128))])):(_(),u(`div`,E,[(_(!0),u(i,null,n(t.value.slots,e=>(_(),u(`code`,{key:e},`#`+f(e),1))),128))]))],64)):g(``,!0),e(`p`,null,f(h(a)(`来自组件包的 TypeScript 声明。原生 HTML 属性和未声明类型的插槽请参考源码。`,`Generated from the package declarations. See the source for forwarded HTML attributes and untyped slots.`)),1)])])):g(``,!0)}}),[[`__scopeId`,`data-v-28e58d60`]]);export{O as default};