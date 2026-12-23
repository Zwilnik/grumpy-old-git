#!/bin/sh
# grumpy.sh DATA_DIR start|toggle [on|off]
# On/off is remembered per project, so he doesn't turn up where he isn't wanted.
data=$1 action=$2 want=$3
project=${CLAUDE_PROJECT_DIR:-$PWD}
flag="$data/on-$(printf %s "$project" | cksum | tr ' ' '-')"
persona="$(dirname "$0")/../persona.md"

if [ "$action" = start ]; then
  [ -f "$flag" ] && { echo "The user has switched this persona on. Follow it in every reply until they switch it off."; cat "$persona"; }
  exit 0
fi

case $want in
  on|off) ;;
  '') if [ -f "$flag" ]; then want=off; else want=on; fi ;;
  *) echo "Nothing changed: '/grumpy' takes 'on', 'off' or nothing. Tell the user that."; exit 0 ;;
esac

if [ "$want" = on ]; then
  mkdir -p "$data" && : > "$flag" || { echo "Could not save the switch in $data. Tell the user."; exit 0; }
  echo "Grumpy Old Git is now ON. Follow this persona in every reply until the user switches it off."
  cat "$persona"
else
  rm -f "$flag"
  echo "Grumpy Old Git is now OFF. Drop the persona completely and go back to your normal voice."
fi
