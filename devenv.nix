{ pkgs, ... }:
{
  name = "storm-software/action-catalog-sync";

  dotenv.enable = true;
  dotenv.filename = [
    ".env"
  ];
  dotenv.disableHint = true;

  packages = with pkgs; [
    zizmor
  ];
}
